"use client"

import { useState, useTransition } from "react"
import { CheckCircle2, Flame, Loader2 } from "lucide-react"
import { registerTeam } from "@/app/actions/public"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type Props = {
  entryFee: number
  totalSlots: number
  filledSlots: number
}

export function RegisterSection({ entryFee, totalSlots, filledSlots }: Props) {
  const [pending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<{ slot: number | null } | null>(null)
  const [method, setMethod] = useState("UPI")

  const available = Math.max(0, totalSlots - filledSlots)
  const pct = totalSlots > 0 ? Math.min(100, Math.round((filledSlots / totalSlots) * 100)) : 0
  const full = available <= 0

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    const fd = new FormData(e.currentTarget)
    const input = {
      teamName: String(fd.get("teamName") || ""),
      leaderName: String(fd.get("leaderName") || ""),
      gameId: String(fd.get("gameId") || ""),
      phone: String(fd.get("phone") || ""),
      email: String(fd.get("email") || ""),
      player2: String(fd.get("player2") || ""),
      player3: String(fd.get("player3") || ""),
      player4: String(fd.get("player4") || ""),
      paymentMethod: method,
      paymentRef: String(fd.get("paymentRef") || ""),
    }
    startTransition(async () => {
      const res = await registerTeam(input)
      if (res.ok) {
        setSuccess({ slot: res.slotNumber ?? null })
      } else {
        setError(res.error)
      }
    })
  }

  return (
    <section id="register" className="border-t border-border bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow="Lock Your Spot" title="Squad Registration" />

        <div className="mt-10 grid gap-6 lg:grid-cols-5">
          {/* Slots panel */}
          <div id="slots" className="lg:col-span-2">
            <Card className="h-full p-6">
              <div className="flex items-center gap-2 text-primary">
                <Flame className="h-5 w-5" />
                <h3 className="font-heading text-lg font-bold uppercase tracking-wide text-foreground">Live Slots</h3>
              </div>

              <div className="mt-6 flex items-end justify-between">
                <div>
                  <p className="font-heading text-5xl font-bold text-fire">{available}</p>
                  <p className="text-sm text-muted-foreground">slots remaining</p>
                </div>
                <p className="text-sm text-muted-foreground">
                  {filledSlots}/{totalSlots} filled
                </p>
              </div>

              <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>

              <div className="mt-6 space-y-3 text-sm text-muted-foreground">
                <p className="flex items-center justify-between border-b border-border pb-2">
                  <span>Entry Fee</span>
                  <span className="font-semibold text-foreground">{entryFee === 0 ? "FREE" : `₹${entryFee}`}</span>
                </p>
                <p className="flex items-center justify-between border-b border-border pb-2">
                  <span>One entry per Game ID</span>
                  <span className="font-semibold text-primary">Enforced</span>
                </p>
                <p className="text-pretty text-xs leading-relaxed">
                  Anti-cheat: each in-game ID can register only once. Duplicate IDs are automatically rejected to keep
                  the lobby fair.
                </p>
              </div>
            </Card>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <Card className="p-6">
              {success ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <CheckCircle2 className="h-14 w-14 text-primary" />
                  <h3 className="mt-4 font-heading text-2xl font-bold uppercase text-foreground">You&apos;re In!</h3>
                  {success.slot != null && (
                    <p className="mt-1 text-muted-foreground">
                      Your slot number is <span className="font-bold text-fire">#{success.slot}</span>
                    </p>
                  )}
                  <p className="mt-2 max-w-sm text-pretty text-sm text-muted-foreground">
                    Save your slot number. Payment will be verified by admins — check the &quot;Find Team&quot; section
                    for your status.
                  </p>
                  <Button className="mt-6" variant="outline" onClick={() => setSuccess(null)}>
                    Register Another Team
                  </Button>
                </div>
              ) : full ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Flame className="h-12 w-12 text-destructive" />
                  <h3 className="mt-3 font-heading text-2xl font-bold uppercase text-foreground">Slots Full</h3>
                  <p className="mt-1 text-muted-foreground">Registration is closed for this tournament.</p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="flex flex-col gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field name="teamName" label="Team Name" required placeholder="Inferno Squad" />
                    <Field name="leaderName" label="Leader Name" required placeholder="Your name" />
                    <Field name="gameId" label="In-Game ID" required placeholder="e.g. 1234567890" />
                    <Field name="phone" label="Phone Number" required placeholder="10-digit number" type="tel" />
                  </div>

                  <Field name="email" label="Email (optional)" placeholder="you@email.com" type="email" />

                  <div className="grid gap-4 sm:grid-cols-3">
                    <Field name="player2" label="Player 2" placeholder="IGN" />
                    <Field name="player3" label="Player 3" placeholder="IGN" />
                    <Field name="player4" label="Player 4" placeholder="IGN" />
                  </div>

                  {entryFee > 0 && (
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="flex flex-col gap-2">
                        <Label>Payment Method</Label>
                        <Select value={method} onValueChange={setMethod}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="UPI">UPI</SelectItem>
                            <SelectItem value="Paytm">Paytm</SelectItem>
                            <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <Field name="paymentRef" label="Payment Ref / UTR" placeholder="Transaction ID" />
                    </div>
                  )}

                  {error && (
                    <p className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive" role="alert">
                      {error}
                    </p>
                  )}

                  <Button type="submit" size="lg" disabled={pending} className="mt-2 font-semibold glow-fire">
                    {pending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Registering...
                      </>
                    ) : (
                      `Confirm Registration${entryFee > 0 ? ` · ₹${entryFee}` : ""}`
                    )}
                  </Button>
                </form>
              )}
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  name,
  label,
  required,
  placeholder,
  type = "text",
}: {
  name: string
  label: string
  required?: boolean
  placeholder?: string
  type?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={name}>
        {label} {required && <span className="text-primary">*</span>}
      </Label>
      <Input id={name} name={name} required={required} placeholder={placeholder} type={type} />
    </div>
  )
}

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</span>
      <h2 className="mt-2 font-heading text-3xl font-bold uppercase tracking-tight text-foreground md:text-4xl">
        {title}
      </h2>
      <div className="mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-primary to-accent" />
    </div>
  )
}
