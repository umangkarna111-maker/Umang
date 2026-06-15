import { Crown, Medal } from "lucide-react"
import { Card } from "@/components/ui/card"
import { SectionHeading } from "@/components/register-section"

type Entry = {
  id: number
  teamName: string
  matchesPlayed: number
  wins: number
  placePoints: number
  kills: number
  totalPoints: number
}

export function PointTableSection({ entries }: { entries: Entry[] }) {
  return (
    <section id="points" className="border-t border-border bg-card/30 py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4">
        <SectionHeading eyebrow="Standings" title="Point Table" />

        <Card className="mt-10 overflow-hidden p-0">
          {entries.length === 0 ? (
            <div className="px-6 py-16 text-center text-muted-foreground">
              Point table will be updated live once matches begin.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-secondary/50 text-left uppercase tracking-wide text-muted-foreground">
                    <th className="px-4 py-3 font-semibold">#</th>
                    <th className="px-4 py-3 font-semibold">Team</th>
                    <th className="px-4 py-3 text-center font-semibold">M</th>
                    <th className="px-4 py-3 text-center font-semibold">Wins</th>
                    <th className="px-4 py-3 text-center font-semibold">Place</th>
                    <th className="px-4 py-3 text-center font-semibold">Kills</th>
                    <th className="px-4 py-3 text-right font-semibold">Pts</th>
                  </tr>
                </thead>
                <tbody>
                  {entries.map((e, i) => (
                    <tr
                      key={e.id}
                      className={`border-b border-border/60 transition-colors hover:bg-secondary/40 ${
                        i < 3 ? "bg-primary/5" : ""
                      }`}
                    >
                      <td className="px-4 py-3">
                        <RankBadge rank={i + 1} />
                      </td>
                      <td className="px-4 py-3 font-semibold text-foreground">{e.teamName}</td>
                      <td className="px-4 py-3 text-center text-muted-foreground">{e.matchesPlayed}</td>
                      <td className="px-4 py-3 text-center text-muted-foreground">{e.wins}</td>
                      <td className="px-4 py-3 text-center text-muted-foreground">{e.placePoints}</td>
                      <td className="px-4 py-3 text-center text-muted-foreground">{e.kills}</td>
                      <td className="px-4 py-3 text-right font-heading text-base font-bold text-fire">{e.totalPoints}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </section>
  )
}

function RankBadge({ rank }: { rank: number }) {
  if (rank === 1)
    return (
      <span className="inline-flex items-center gap-1 font-bold text-amber-400">
        <Crown className="h-4 w-4" /> 1
      </span>
    )
  if (rank === 2)
    return (
      <span className="inline-flex items-center gap-1 font-bold text-zinc-300">
        <Medal className="h-4 w-4" /> 2
      </span>
    )
  if (rank === 3)
    return (
      <span className="inline-flex items-center gap-1 font-bold text-orange-400">
        <Medal className="h-4 w-4" /> 3
      </span>
    )
  return <span className="font-medium text-muted-foreground">{rank}</span>
}
