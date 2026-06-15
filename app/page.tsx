import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { RegisterSection } from "@/components/register-section"
import { PointTableSection } from "@/components/point-table-section"
import { SearchSection } from "@/components/search-section"
import { HighlightsSection } from "@/components/highlights-section"
import { RulesFooter } from "@/components/rules-footer"
import { getHighlights, getPointTable, getSlotInfo, getTournament } from "@/app/actions/public"

export const dynamic = "force-dynamic"

export default async function HomePage() {
  const [tournament, slots, points, highlights] = await Promise.all([
    getTournament(),
    getSlotInfo(),
    getPointTable(),
    getHighlights(),
  ])

  const t = tournament ?? {
    name: "HS Showdown",
    game: "Free Fire",
    mode: "Squad",
    entryFee: 50,
    prizePool: 10000,
    totalSlots: 48,
    matchDate: null,
    rules: null,
  }

  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <main>
        <HeroSection
          name={t.name}
          game={t.game}
          mode={t.mode}
          entryFee={t.entryFee}
          prizePool={t.prizePool}
          totalSlots={slots.total}
          filledSlots={slots.filled}
          matchDate={t.matchDate ? new Date(t.matchDate).toISOString() : null}
        />
        <RegisterSection entryFee={t.entryFee} totalSlots={slots.total} filledSlots={slots.filled} />
        <PointTableSection entries={points} />
        <SearchSection />
        <HighlightsSection highlights={highlights} />
        <RulesFooter rules={t.rules} />
      </main>
    </div>
  )
}
