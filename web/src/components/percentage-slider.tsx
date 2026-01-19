"use client"

import { useRef } from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"
import { cn } from "@/lib/utils"

interface PercentageSliderProps {
    value?: number
    onChange: (value: number) => void
    defaultValue?: number
    className?: string
}

export default function PercentageSlider({
    value,
    onChange,
    className
}: PercentageSliderProps) {


    const percentage = value || 0
    const isDraggingRef = useRef(false)
    const snapPoints = [0, 25, 50, 75, 100]

    // Handle slider drag start
    const handleDragStart = () => {
        isDraggingRef.current = true
    }

    return (
        <div className={cn("w-full relative  px-2 pb-4  ", className)}>

            {/* Custom slider implementation for precise control */}
            <div className="relative min-h-7 w-full">
                {/* Track background */}
                <div className="absolute top-1/2 left-0 right-0 h-[0.5px] -translate-y-1/2 bg-text-disabled rounded-full " />

                {/* Active track */}
                <div
                    className="absolute top-1/2 left-0 h-[0.5px] -translate-y-1/2 bg-white rounded-full"
                    style={{ width: `${percentage}%` }}
                />

                {/* Markers */}
                {snapPoints.map((point) => {
                    return (
                        <div
                            key={point}
                            className={cn(
                                "absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2",
                                "border-[0.5px] border-text-disabled bg-background rotate-45 rounded-xs",
                                point <= percentage ? "border-background bg-white" : "",
                            )}
                            style={{ left: `${point}%` }}
                        // onClick={() => onChange?.(point)}
                        />
                    )
                })}

                {/* Draggable thumb */}
                <div
                    className="absolute top-1/2 w-2 h-2 -translate-x-1/2 -translate-y-1/2 bg-white cursor-pointer"
                    style={{
                        left: `${percentage}%`,
                        rotate: `45deg`,
                        // transform: `translate(-50%, -50%)`,
                    }}
                    onMouseDown={(e) => {
                        const handleMouseMove = (moveEvent: MouseEvent) => {
                            if (!e.currentTarget) return
                            const sliderRect = e.currentTarget?.parentElement?.getBoundingClientRect()
                            if (!sliderRect) return

                            const newPosition = ((moveEvent.clientX - sliderRect.left) / sliderRect.width) * 100
                            const clampedPosition = Math.max(0, Math.min(100, newPosition))
                            onChange(clampedPosition)
                        }

                        const handleMouseUp = () => {
                            document.removeEventListener("mousemove", handleMouseMove)
                            document.removeEventListener("mouseup", handleMouseUp)
                            onChange(percentage)
                        }

                        document.addEventListener("mousemove", handleMouseMove)
                        document.addEventListener("mouseup", handleMouseUp)
                    }}
                />

                {/* Hidden native slider for accessibility */}
                <SliderPrimitive.Root
                    className="absolute inset-0 opacity-0"
                    value={[percentage]}
                    max={100}
                    min={0}
                    step={1}
                    onValueChange={(value) => onChange(value[0] || 0)}
                >
                    <SliderPrimitive.Track className="relative h-full">
                        <SliderPrimitive.Range />
                    </SliderPrimitive.Track>
                    <SliderPrimitive.Thumb onPointerDown={handleDragStart} />
                </SliderPrimitive.Root>

            </div>
            <div className="absolute text-white text-sm bottom-0 text-center"
                style={{
                    left: `${percentage}%`,
                    transform: `translate(${-percentage}%)`,
                }}
            >{Math.round(percentage)}%</div>
            {/* Percentage display */}

        </div>
    )
}
