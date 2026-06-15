"use server"

import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { highlight, pointEntry, registration, tournament } from "@/lib/db/schema"
import { desc, eq, sql } from "drizzle-orm"
import { headers } from "next/headers"
import { revalidatePath } from "next/cache"

const TID = 1

async function requireAdmin() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error("Unauthorized")
  return session.user.id
}

/* ---------------- Registrations ---------------- */

export async function getAllRegistrations() {
  await requireAdmin()
  return db.select().from(registration).where(eq(registration.tournamentId, TID)).orderBy(desc(registration.createdAt))
}

export async function getAdminStats() {
  await requireAdmin()
  const t = await db.select().from(tournament).where(eq(tournament.id, TID)).limit(1)
  const counts = await db
    .select({
      total: sql<number>`count(*)::int`,
      paid: sql<number>`count(*) filter (where ${registration.paymentStatus} = 'paid')::int`,
      pending: sql<number>`count(*) filter (where ${registration.paymentStatus} = 'pending')::int`,
    })
    .from(registration)
    .where(eq(registration.tournamentId, TID))

  const totalSlots = t[0]?.totalSlots ?? 48
  const entryFee = t[0]?.entryFee ?? 0
  const c = counts[0] ?? { total: 0, paid: 0, pending: 0 }
  return {
    totalSlots,
    registered: c.total,
    available: Math.max(0, totalSlots - c.total),
    paid: c.paid,
    pending: c.pending,
    revenue: c.paid * entryFee,
  }
}

export async function updatePaymentStatus(id: number, status: string) {
  await requireAdmin()
  await db.update(registration).set({ paymentStatus: status }).where(eq(registration.id, id))
  revalidatePath("/admin")
}

export async function deleteRegistration(id: number) {
  await requireAdmin()
  await db.delete(registration).where(eq(registration.id, id))
  revalidatePath("/admin")
  revalidatePath("/")
}

/* ---------------- Tournament settings ---------------- */

export async function updateTournament(input: {
  name: string
  game: string
  mode: string
  entryFee: number
  prizePool: number
  totalSlots: number
  status: string
  rules: string
}) {
  await requireAdmin()
  await db
    .update(tournament)
    .set({
      name: input.name,
      game: input.game,
      mode: input.mode,
      entryFee: input.entryFee,
      prizePool: input.prizePool,
      totalSlots: input.totalSlots,
      status: input.status,
      rules: input.rules,
    })
    .where(eq(tournament.id, TID))
  revalidatePath("/admin")
  revalidatePath("/")
}

/* ---------------- Point table ---------------- */

export async function getAdminPointTable() {
  await requireAdmin()
  return db.select().from(pointEntry).where(eq(pointEntry.tournamentId, TID)).orderBy(desc(pointEntry.totalPoints))
}

export async function upsertPointEntry(input: {
  id?: number
  teamName: string
  matchesPlayed: number
  wins: number
  placePoints: number
  kills: number
}) {
  await requireAdmin()
  const totalPoints = input.placePoints + input.kills
  if (input.id) {
    await db
      .update(pointEntry)
      .set({
        teamName: input.teamName,
        matchesPlayed: input.matchesPlayed,
        wins: input.wins,
        placePoints: input.placePoints,
        kills: input.kills,
        totalPoints,
        updatedAt: new Date(),
      })
      .where(eq(pointEntry.id, input.id))
  } else {
    await db.insert(pointEntry).values({
      tournamentId: TID,
      teamName: input.teamName,
      matchesPlayed: input.matchesPlayed,
      wins: input.wins,
      placePoints: input.placePoints,
      kills: input.kills,
      totalPoints,
    })
  }
  revalidatePath("/admin")
  revalidatePath("/")
}

export async function deletePointEntry(id: number) {
  await requireAdmin()
  await db.delete(pointEntry).where(eq(pointEntry.id, id))
  revalidatePath("/admin")
  revalidatePath("/")
}

/* ---------------- Highlights ---------------- */

export async function createHighlight(input: {
  title: string
  description: string
  imageUrl: string
  tournamentName: string
}) {
  await requireAdmin()
  await db.insert(highlight).values({
    title: input.title,
    description: input.description || null,
    imageUrl: input.imageUrl || null,
    tournamentName: input.tournamentName || null,
  })
  revalidatePath("/admin")
  revalidatePath("/")
}

export async function deleteHighlight(id: number) {
  await requireAdmin()
  await db.delete(highlight).where(eq(highlight.id, id))
  revalidatePath("/admin")
  revalidatePath("/")
}
