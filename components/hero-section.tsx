"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { Trophy, Users, Flame, IndianRupee } from "lucide-react"
import { Button } from "@/components/ui/button"

type Props = {
  name: string
  game: string
  mode: string
  entryFee: number
  prizePool: number
  totalSlots: number
  filledSlots: number
  matchDate: string | null
}

function useCountdown(target: string | null) {
  const [now, setNow] = useState<number>(() => Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  if (!target) return null
  const diff = new Date(target).getTime() - now
  if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0 }
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff / 3600000) % 24),
    m: Math.floor((diff / 60000) % 60),
    s: Math.floor((diff / 1000) % 60),
  }
}

export function HeroSection({ name, game, mode, entryFee, prizePool, totalSlots, filledSlots, matchDate }: Props) {
  const cd = useCountdown(matchDate)
  const available = Math.max(0, totalSlots - filledSlots)

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image src="/hero-battle.png" alt="" fill priority className="object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-28">
        <div className="flex flex-col items-center text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            <Flame className="h-3.5 w-3.5" />
            {game} · {mode}
          </span>

          <h1 className="font-heading text-balance text-5xl font-bold uppercase leading-[0.95] tracking-tight text-foreground md:text-7xl lg:text-8xl">
            <span className="animate-flicker text-fire">{name}</span>
          </h1>

          <p className="mt-5 max-w-2xl text-pretty text-base text-muted-foreground md:text-lg">
            Lock your slot, drop in, and fight for glory. The arena is hot, the stakes are real. Only the sharpest squads
            survive the fire.
          </p>

          {cd && (
            <div className="mt-8 flex items-center gap-2 md:gap-3">
              {[
                { v: cd.d, l: "Days" },
                { v: cd.h, l: "Hrs" },
                { v: cd.m, l: "Min" },
                { v: cd.s, l: "Sec" },
              ].map((unit) => (
                <div
                  key={unit.l}
                  className="flex min-w-16 flex-col items-center rounded-lg border border-border bg-card/80 px-3 py-2 backdrop-blur"
                >
                  <span className="font-heading text-2xl font-bold tabular-nums text-foreground md:text-3xl">
                    {String(unit.v).padStart(2, "0")}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{unit.l}</span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="font-semibold glow-fire">
              <a href="#register">Register Your Squad</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#points">View Point Table</a>
            </Button>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          <StatCard icon={<Trophy className="h-5 w-5" />} label="Prize Pool" value={`₹${prizePool.toLocaleString("en-IN")}`} />
          <StatCard icon={<IndianRupee className="h-5 w-5" />} label="Entry Fee" value={entryFee === 0 ? "FREE" : `₹${entryFee}`} />
          <StatCard icon={<Users className="h-5 w-5" />} label="Total Slots" value={String(totalSlots)} />
          <StatCard
            icon={<Flame className="h-5 w-5" />}
            label="Slots Left"
            value={String(available)}
            highlight={available <= 5}
          />
        </div>
      </div>
    </section>
  )
}

function StatCard({
  icon,
  label,
  value,
  highlight,
}: {
  icon: React.ReactNode
  label: string
  value: string
  highlight?: boolean
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-card/70 p-4 backdrop-blur">
      <div className={`rounded-lg p-2 ${highlight ? "bg-destructive/15 text-destructive" : "bg-primary/15 text-primary"}`}>
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
        <p className="truncate font-heading text-xl font-bold text-foreground">{value}</p>
      </div>
    </div>
  )
}
