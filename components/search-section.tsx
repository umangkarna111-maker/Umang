"use client"

import { useState, useTransition } from "react"
import { Search, Loader2 } from "lucide-react"
import { searchRegistration } from "@/app/actions/public"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SectionHeading } from "@/components/register-section"

type Result = {
  id: number
  teamName: string
  leaderName: string
  gameId: string
  slotNumber: number | null
  paymentStatus: string
}

export function SearchSection() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<Result[] | null>(null)
  const [pending, startTransition] = useTransition()

  function onSearch(e: React.FormEvent) {
    e.preventDefault()
    startTransition(async () => {
      const res = await searchRegistration(query)
      setResults(res as Result[])
    })
  }

  return (
    <section id="search" className="border-t border-border bg-background py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4">
        <SectionHeading eyebrow="Verify Entry" title="Find Your Team" />
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Search by team name, leader, or in-game ID to confirm your registration and payment status.
        </p>

        <form onSubmit={onSearch} className="mt-8 flex gap-2">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Team name, leader, or Game ID..."
            aria-label="Search registrations"
          />
          <Button type="submit" disabled={pending || !query.trim()} className="font-semibold">
            {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            <span className="hidden sm:inline">Search</span>
          </Button>
        </form>

        {results && (
          <div className="mt-6 flex flex-col gap-3">
            {results.length === 0 ? (
              <p className="text-center text-sm text-muted-foreground">No registrations found for that search.</p>
            ) : (
              results.map((r) => (
                <Card key={r.id} className="flex items-center justify-between gap-4 p-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="truncate font-heading text-lg font-bold text-foreground">{r.teamName}</p>
                      {r.slotNumber != null && (
                        <span className="text-xs font-semibold text-fire">Slot #{r.slotNumber}</span>
                      )}
                    </div>
                    <p className="truncate text-sm text-muted-foreground">
                      {r.leaderName} · ID: {r.gameId}
                    </p>
                  </div>
                  <Badge
                    variant={r.paymentStatus === "paid" ? "default" : "secondary"}
                    className={r.paymentStatus === "paid" ? "bg-primary text-primary-foreground" : ""}
                  >
                    {r.paymentStatus === "paid" ? "Confirmed" : "Pending"}
                  </Badge>
                </Card>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  )
}
