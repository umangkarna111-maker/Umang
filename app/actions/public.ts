"use server"

import { db } from "@/lib/db"
import { highlight, pointEntry, registration, tournament } from "@/lib/db/schema"
import { and, asc, desc, eq, ilike, or, sql } from "drizzle-orm"
import { revalidatePath } from "next/cache"

const TID = 1

export async function getTournament() {
  const rows = await db.select().from(tournament).where(eq(tournament.id, TID)).limit(1)
  return rows[0] ?? null
}

export async function getSlotInfo() {
  const t = await getTournament()
  const total = t?.totalSlots ?? 48
  const taken = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(registration)
    .where(eq(registration.tournamentId, TID))
  const filled = taken[0]?.count ?? 0
  return { total, filled, available: Math.max(0, total - filled) }
}

export async function getPointTable() {
  return db
    .select()
    .from(pointEntry)
    .where(eq(pointEntry.tournamentId, TID))
    .orderBy(desc(pointEntry.totalPoints), desc(pointEntry.kills))
}

export async function getHighlights() {
  return db.select().from(highlight).orderBy(desc(highlight.createdAt))
}

export type RegistrationInput = {
  teamName: string
  leaderName: string
  gameId: string
  phone: string
  email?: string
  player2?: string
  player3?: string
  player4?: string
  paymentMethod: string
  paymentRef?: string
}

export async function registerTeam(input: RegistrationInput) {
  // Basic validation
  const teamName = input.teamName?.trim()
  const leaderName = input.leaderName?.trim()
  const gameId = input.gameId?.trim()
  const phone = input.phone?.trim()

  if (!teamName || !leaderName || !gameId || !phone) {
    return { ok: false as const, error: "Please fill in all required fields." }
  }
  if (!/^\d{6,15}$/.test(phone.replace(/\D/g, ""))) {
    return { ok: false as const, error: "Please enter a valid phone number." }
  }

  // Slot availability
  const slots = await getSlotInfo()
  if (slots.available <= 0) {
    return { ok: false as const, error: "All slots are full. Registration is closed." }
  }

  // Anti-cheat: one game ID per tournament
  const existing = await db
    .select({ id: registration.id })
    .from(registration)
    .where(and(eq(registration.tournamentId, TID), ilike(registration.gameId, gameId)))
    .limit(1)

  if (existing.length > 0) {
    return {
      ok: false as const,
      error: "This Game ID is already registered for this tournament. Only one entry per player is allowed.",
    }
  }

  const slotNumber = slots.filled + 1

  try {
    const inserted = await db
      .insert(registration)
      .values({
        tournamentId: TID,
        teamName,
        leaderName,
        gameId,
        phone,
        email: input.email?.trim() || null,
        player2: input.player2?.trim() || null,
        player3: input.player3?.trim() || null,
        player4: input.player4?.trim() || null,
        paymentMethod: input.paymentMethod || "UPI",
        paymentRef: input.paymentRef?.trim() || null,
        paymentStatus: "pending",
        slotNumber,
      })
      .returning({ id: registration.id, slotNumber: registration.slotNumber })

    revalidatePath("/")
    return { ok: true as const, id: inserted[0].id, slotNumber: inserted[0].slotNumber }
  } catch (e: any) {
    // Unique index violation fallback
    if (e?.code === "23505") {
      return {
        ok: false as const,
        error: "This Game ID is already registered for this tournament.",
      }
    }
    return { ok: false as const, error: "Something went wrong. Please try again." }
  }
}

export async function searchRegistration(query: string) {
  const q = query?.trim()
  if (!q) return []
  return db
    .select({
      id: registration.id,
      teamName: registration.teamName,
      leaderName: registration.leaderName,
      gameId: registration.gameId,
      slotNumber: registration.slotNumber,
      paymentStatus: registration.paymentStatus,
      createdAt: registration.createdAt,
    })
    .from(registration)
    .where(
      and(
        eq(registration.tournamentId, TID),
        or(
          ilike(registration.teamName, `%${q}%`),
          ilike(registration.gameId, `%${q}%`),
          ilike(registration.leaderName, `%${q}%`),
        ),
      ),
    )
    .orderBy(asc(registration.slotNumber))
    .limit(20)
}
