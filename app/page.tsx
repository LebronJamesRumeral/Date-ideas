'use client'

import { useMemo, useState } from 'react'
import { DateCard } from '@/components/date-card'
import { RollButton } from '@/components/roll-button'
import {
  getRandomDateIdea,
  getRandomBudget,
  getRandomMiniGame,
  DateIdea,
  BudgetLevel,
  MiniGame,
  Vibe,
  vibes,
} from '@/lib/date-ideas'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Switch } from '@/components/ui/switch'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Heart } from 'lucide-react'

export default function Home() {
  const [dateIdea, setDateIdea] = useState<DateIdea | null>(null)
  const [budget, setBudget] = useState<BudgetLevel | null>(null)
  const [isLocked, setIsLocked] = useState(false)
  const [isRolling, setIsRolling] = useState(false)
  const [moodBias, setMoodBias] = useState<Vibe[]>([])
  const [pairMode, setPairMode] = useState(false)
  const [personA, setPersonA] = useState<Vibe[]>([])
  const [personB, setPersonB] = useState<Vibe[]>([])
  const [miniGame, setMiniGame] = useState<MiniGame | null>(null)

  const vibeWeights = useMemo(() => {
    const weights: Record<Vibe, number> = {
      Cozy: 1,
      Playful: 1,
      Adventurous: 1,
      Romantic: 1,
    }

    moodBias.forEach(vibe => {
      weights[vibe] += 2
    })

    if (pairMode) {
      personA.forEach(vibe => {
        weights[vibe] += 1
      })
      personB.forEach(vibe => {
        weights[vibe] += 1
      })
    }

    return weights
  }, [moodBias, pairMode, personA, personB])

  const pickWeightedVibe = (weights: Record<Vibe, number>): Vibe => {
    const total = vibes.reduce((sum, vibe) => sum + weights[vibe], 0)
    let roll = Math.random() * total

    for (const vibe of vibes) {
      roll -= weights[vibe]
      if (roll <= 0) return vibe
    }

    return vibes[0]
  }

  const handleRoll = async () => {
    if (isLocked || isRolling) return

    setIsRolling(true)
    
    // Simulate a rolling animation
    await new Promise(resolve => setTimeout(resolve, 800))
    
    const newBudget = getRandomBudget()
    const selectedVibe = pickWeightedVibe(vibeWeights)
    const newIdea = getRandomDateIdea(newBudget, selectedVibe)
    const newMiniGame = getRandomMiniGame()
    
    setBudget(newBudget)
    setDateIdea(newIdea)
    setMiniGame(newMiniGame)
    setIsRolling(false)
  }

  const handleReroll = () => {
    setIsLocked(false)
    handleRoll()
  }

  const handleToggleLock = () => {
    setIsLocked(!isLocked)
  }

  return (
    <div className="min-h-[100svh] bg-gradient-to-br from-background via-background to-secondary/10 flex flex-col items-center justify-center px-4 py-5 sm:p-8">
      <main className="w-full max-w-5xl space-y-6 sm:space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="flex items-center justify-center gap-2">
            <Heart className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
            <h1 className="text-4xl sm:text-6xl font-light text-foreground">
              Date Ideas
            </h1>
          </div>
          <p className="text-base sm:text-lg text-muted-foreground font-light">
            Make every moment together special
          </p>
        </div>

        <section className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-8">
          <div className="space-y-5">
            {/* Date Card */}
            <DateCard
              dateIdea={dateIdea}
              budget={budget}
              isLocked={isLocked}
              onReroll={handleReroll}
              onToggleLock={handleToggleLock}
            />
          </div>

          <div className="space-y-4">
            <div className="bg-card border border-border rounded-2xl px-4 sm:px-6 shadow-sm">
              <Accordion type="multiple" className="w-full">
                <AccordionItem value="mood" className="border-border/60">
                  <AccordionTrigger className="text-sm">Mood Bias</AccordionTrigger>
                  <AccordionContent className="space-y-3">
                    <p className="text-xs text-muted-foreground">
                      Pick one or more vibes to nudge the roll.
                    </p>
                    <ToggleGroup
                      type="multiple"
                      value={moodBias}
                      onValueChange={value => setMoodBias(value as Vibe[])}
                      variant="outline"
                      size="sm"
                      className="w-full flex-wrap"
                    >
                      {vibes.map(vibe => (
                        <ToggleGroupItem key={`m-${vibe}`} value={vibe} className="flex-1">
                          {vibe}
                        </ToggleGroupItem>
                      ))}
                    </ToggleGroup>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="pair" className="border-border/60">
                  <AccordionTrigger className="text-sm">Pair Mode</AccordionTrigger>
                  <AccordionContent className="space-y-3">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-xs text-muted-foreground">
                        Each person picks vibes. The roll blends both.
                      </p>
                      <Switch checked={pairMode} onCheckedChange={setPairMode} />
                    </div>

                    {pairMode && (
                      <div className="grid gap-3">
                        <div className="bg-secondary/30 rounded-xl p-3 space-y-2">
                          <p className="text-xs font-medium text-foreground">Person A</p>
                          <ToggleGroup
                            type="multiple"
                            value={personA}
                            onValueChange={value => setPersonA(value as Vibe[])}
                            variant="outline"
                            size="sm"
                            className="w-full flex-wrap"
                          >
                            {vibes.map(vibe => (
                              <ToggleGroupItem key={`a-sm-${vibe}`} value={vibe} className="flex-1">
                                {vibe}
                              </ToggleGroupItem>
                            ))}
                          </ToggleGroup>
                        </div>
                        <div className="bg-secondary/30 rounded-xl p-3 space-y-2">
                          <p className="text-xs font-medium text-foreground">Person B</p>
                          <ToggleGroup
                            type="multiple"
                            value={personB}
                            onValueChange={value => setPersonB(value as Vibe[])}
                            variant="outline"
                            size="sm"
                            className="w-full flex-wrap"
                          >
                            {vibes.map(vibe => (
                              <ToggleGroupItem key={`b-sm-${vibe}`} value={vibe} className="flex-1">
                                {vibe}
                              </ToggleGroupItem>
                            ))}
                          </ToggleGroup>
                        </div>
                      </div>
                    )}
                  </AccordionContent>
                </AccordionItem>
                {dateIdea && miniGame && (
                  <AccordionItem value="mini" className="border-border/60">
                    <AccordionTrigger className="text-sm">Mini-Game</AccordionTrigger>
                    <AccordionContent className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium px-2 py-1 rounded-full bg-accent/20 text-foreground">
                          {miniGame.type}
                        </span>
                        <button
                          type="button"
                          onClick={() => setMiniGame(getRandomMiniGame())}
                          className="text-xs text-primary hover:text-primary/80 transition-colors"
                        >
                          New
                        </button>
                      </div>
                      <p className="text-sm text-foreground">{miniGame.prompt}</p>
                    </AccordionContent>
                  </AccordionItem>
                )}
              </Accordion>
            </div>

            {/* Roll Button */}
            <div className="flex justify-center">
              <RollButton onClick={handleRoll} isRolling={isRolling} />
            </div>
          </div>
        </section>

        {/* Footer Message */}
        {!dateIdea && (
          <p className="text-center text-sm text-muted-foreground">
            Click the button above to get started
          </p>
        )}
      </main>
    </div>
  )
}
