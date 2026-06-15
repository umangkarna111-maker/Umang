import Image from "next/image"
import { Card } from "@/components/ui/card"
import { SectionHeading } from "@/components/register-section"

type Highlight = {
  id: number
  title: string
  description: string | null
  imageUrl: string | null
  tournamentName: string | null
}

export function HighlightsSection({ highlights }: { highlights: Highlight[] }) {
  return (
    <section id="highlights" className="border-t border-border bg-card/30 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow="Past Glory" title="Tournament Highlights" />

        {highlights.length === 0 ? (
          <p className="mt-10 text-center text-sm text-muted-foreground">
            Highlights from past tournaments will appear here soon.
          </p>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((h) => (
              <Card key={h.id} className="group overflow-hidden p-0">
                <div className="relative aspect-video overflow-hidden bg-secondary">
                  {h.imageUrl ? (
                    <Image
                      src={h.imageUrl || "/placeholder.svg"}
                      alt={h.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-muted-foreground">No image</div>
                  )}
                </div>
                <div className="p-4">
                  {h.tournamentName && (
                    <p className="text-xs font-semibold uppercase tracking-wide text-primary">{h.tournamentName}</p>
                  )}
                  <h3 className="mt-1 font-heading text-lg font-bold text-foreground">{h.title}</h3>
                  {h.description && <p className="mt-1 text-pretty text-sm text-muted-foreground">{h.description}</p>}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
