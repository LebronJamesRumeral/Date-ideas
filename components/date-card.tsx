'use client'

import { DateIdea, BudgetLevel } from '@/lib/date-ideas'
import { Heart, Lock, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

interface DateCardProps {
  dateIdea: DateIdea | null
  budget: BudgetLevel | null
  isLocked: boolean
  onReroll: () => void
  onToggleLock: () => void
}

export function DateCard({
  dateIdea,
  budget,
  isLocked,
  onReroll,
  onToggleLock,
}: DateCardProps) {
  if (!dateIdea || !budget) {
    return (
      <div className="w-full max-w-md mx-auto text-center py-12">
        <Heart className="w-16 h-16 mx-auto mb-4 text-primary/40" />
        <p className="text-muted-foreground text-lg">
          Roll the dice to discover your next adventure together
        </p>
      </div>
    )
  }

  return (
    <div
      className={`w-full max-w-md mx-auto transition-all duration-300 ${
        isLocked ? 'ring-2 ring-primary' : ''
      }`}
    >
      <div className="bg-card border border-border rounded-2xl p-5 sm:p-8 shadow-sm space-y-6">
        {/* Budget Badge */}
        <div className="flex items-center justify-between">
          <span className="inline-block px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium">
            {budget}
          </span>
          <button
            onClick={onToggleLock}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
            title={isLocked ? 'Unlock idea' : 'Lock idea'}
          >
            <Lock
              className={`w-5 h-5 transition-colors ${
                isLocked ? 'text-primary fill-primary' : 'text-muted-foreground'
              }`}
            />
          </button>
        </div>

        {/* Vibe + Duration */}
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-accent/20 text-foreground">
            Vibe: {dateIdea.vibe}
          </span>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-accent/20 text-foreground">
            Duration: {dateIdea.duration}
          </span>
        </div>

        {/* Activity */}
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-light text-foreground">
            {dateIdea.activity}
          </h2>
        </div>

        {/* Suggested Place */}
        <div className="bg-secondary/30 rounded-lg p-4 space-y-1">
          <p className="text-sm text-muted-foreground font-medium">
            Suggested Place
          </p>
          <p className="text-foreground">{dateIdea.suggestedPlace}</p>
        </div>

        {/* Bonding Prompt */}
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground font-medium italic">
            Conversation Spark
          </p>
          <p className="text-lg text-foreground leading-relaxed">
            "{dateIdea.bondingPrompt}"
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="details" className="border-border/60">
            <AccordionTrigger className="py-3 text-sm">
              More details
            </AccordionTrigger>
            <AccordionContent className="space-y-3">
              <div className="bg-secondary/30 rounded-lg p-3 space-y-1">
                <p className="text-xs text-muted-foreground font-medium">
                  Fun Twist
                </p>
                <p className="text-foreground text-sm">{dateIdea.funTwist}</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="bg-muted/60 rounded-lg p-3 space-y-1">
                  <p className="text-xs text-muted-foreground font-medium">
                    Rain Plan
                  </p>
                  <p className="text-foreground text-sm">{dateIdea.rainPlan}</p>
                </div>
                <div className="bg-muted/60 rounded-lg p-3 space-y-1">
                  <p className="text-xs text-muted-foreground font-medium">
                    Soundtrack
                  </p>
                  <p className="text-foreground text-sm">{dateIdea.soundtrack}</p>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <Button
            onClick={onReroll}
            disabled={isLocked}
            variant="outline"
            className="flex-1 h-12 rounded-lg bg-transparent"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Reroll
          </Button>
          <Button
            onClick={onToggleLock}
            variant={isLocked ? 'default' : 'outline'}
            className="flex-1 h-12 rounded-lg"
          >
            {isLocked ? 'Locked ✓' : 'Lock This'}
          </Button>
        </div>
      </div>
    </div>
  )
}
