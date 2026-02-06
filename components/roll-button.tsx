'use client'

import { Dices } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface RollButtonProps {
  onClick: () => void
  isRolling: boolean
}

export function RollButton({ onClick, isRolling }: RollButtonProps) {
  return (
    <Button
      onClick={onClick}
      disabled={isRolling}
      className="h-16 px-8 text-lg sm:h-20 sm:px-12 sm:text-xl rounded-2xl font-light bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg transition-all duration-300"
    >
      <Dices className={`w-6 h-6 mr-3 transition-transform ${isRolling ? 'animate-spin' : ''}`} />
      {isRolling ? 'Rolling...' : 'Roll Date'}
    </Button>
  )
}
