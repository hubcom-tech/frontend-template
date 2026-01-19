"use client"

import * as React from "react"
import * as ProgressPrimitive from "@radix-ui/react-progress"

import { cn } from "@/lib/utils"

const ProgressStripe = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>
>(({ className, value, ...props }, ref) => (
  <ProgressPrimitive.Root
    ref={ref}
    className={cn("relative h-3 w-full overflow-hidden rounded-full bg-gray-900/20", className)}
    {...props}
  >
    <ProgressPrimitive.Indicator
      className="h-full w-full flex-1 transition-all relative overflow-hidden"
      style={{
        transform: `translateX(-${100 - (value || 0)}%)`,
        background: "linear-gradient(90deg, #40F 0.14%, #D000FF 100%)",
      }}
    >
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none animate-stripe-move"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="diagonalStripes"
            x="0"
            y="0"
            width="10"
            height="20"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <rect x="0" y="0" width="5" height="20" fill="rgba(244, 245, 247, 0.10)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#diagonalStripes)" />
      </svg>
    </ProgressPrimitive.Indicator>
  </ProgressPrimitive.Root>
))
ProgressStripe.displayName = ProgressPrimitive.Root.displayName

export { ProgressStripe }
