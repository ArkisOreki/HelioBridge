'use client'

import { cn } from '@/lib/utils'

interface HelioBridgeLogoProps {
  className?: string
  showText?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export function HelioBridgeLogo({ 
  className, 
  showText = true, 
  size = 'md' 
}: HelioBridgeLogoProps) {
  const sizes = {
    sm: { icon: 24, text: 'text-lg' },
    md: { icon: 32, text: 'text-xl' },
    lg: { icon: 40, text: 'text-2xl' },
  }

  const { icon, text } = sizes[size]

  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      {/* Minimalist solar panel with subtle bridge arc */}
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
        aria-hidden="true"
      >
        {/* Solar panel - clean outlined style */}
        <rect
          x="7"
          y="10"
          width="26"
          height="16"
          rx="1.5"
          className="stroke-primary"
          strokeWidth="1.5"
          fill="none"
        />
        {/* Panel grid - 3x2 cells */}
        <line x1="7" y1="18.5" x2="33" y2="18.5" className="stroke-primary/70" strokeWidth="1" />
        <line x1="15.5" y1="10" x2="15.5" y2="26" className="stroke-primary/70" strokeWidth="1" />
        <line x1="24.5" y1="10" x2="24.5" y2="26" className="stroke-primary/70" strokeWidth="1" />
        
        {/* Bridge-inspired arc underneath */}
        <path
          d="M10 28 Q20 34 30 28"
          className="stroke-primary"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
        
        {/* Small sun accent in corner */}
        <circle cx="35" cy="6" r="2.5" className="fill-primary/40" />
      </svg>
      {showText && (
        <span className={cn('font-semibold tracking-tight text-foreground', text)}>
          Helio<span className="text-primary">Bridge</span>
        </span>
      )}
    </div>
  )
}
