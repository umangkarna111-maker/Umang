import Image from "next/image"
import { ShieldAlert } from "lucide-react"
import { Card } from "@/components/ui/card"

export function RulesFooter({ rules }: { rules: string | null }) {
  const ruleLines = (rules ?? "")
    .split(/\n|(?=\d+\.)/)
    .map((r) => r.trim())
    .filter(Boolean)

  return (
    <>
      <section id="rules" className="border-t border-border bg-background py-16">
        <div className="mx-auto max-w-4xl px-4">
          <Card className="p-6 md:p-8">
            <div className="flex items-center gap-2 text-primary">
              <ShieldAlert className="h-5 w-5" />
              <h2 className="font-heading text-2xl font-bold uppercase tracking-wide text-foreground">Rules & Fair Play</h2>
            </div>
            <ul className="mt-5 space-y-3">
              {ruleLines.length > 0 ? (
                ruleLines.map((r, i) => (
                  <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                    <span className="mt-0.5 font-heading font-bold text-fire">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-pretty">{r.replace(/^\d+\.\s*/, "")}</span>
                  </li>
                ))
              ) : (
                <li className="text-sm text-muted-foreground">Rules will be announced before the match.</li>
              )}
            </ul>
          </Card>
        </div>
      </section>

      <footer className="border-t border-border bg-card/40 ember-grid">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-10 text-center">
          <div className="flex items-center gap-2">
            <Image
              src="/hstournament-logo.png"
              alt="HsTournament logo"
              width={36}
              height={36}
              className="h-8 w-8 rounded-md object-cover"
            />
            <span className="font-heading text-lg font-bold uppercase tracking-wider text-foreground">
              Hs<span className="text-fire">Tournament</span>
            </span>
          </div>
          <p className="max-w-md text-pretty text-sm text-muted-foreground">
            The home of competitive mobile esports. Fair play, real prizes, pure fire.
          </p>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} HsTournament. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  )
}
