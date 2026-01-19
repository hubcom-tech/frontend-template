"use client"

import { motion } from "framer-motion"

interface LoadingSpinnerProps {
    size?: number
    strokeWidth?: number
    color?: string
    secondaryColor?: string
    duration?: number
}

export default function LoadingSpinner({
    size = 16,
    strokeWidth = 2,
    color = "var(--primary)", // blue-500
    secondaryColor = "var(--text-primary)", // blue-200
    duration = 5,
}: LoadingSpinnerProps) {
    const radius = (size - strokeWidth) / 2
    const center = size / 2
    const circumference = 2 * Math.PI * radius

    return (
        <div className="flex">
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                {/* Background circle */}
                <circle
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="transparent"
                    stroke={secondaryColor}
                    strokeWidth={strokeWidth}
                />

                {/* Animated spinner circle */}
                <motion.circle
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="transparent"
                    stroke={color}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    initial={{ strokeDasharray: circumference, strokeDashoffset: circumference }}
                    animate={{
                        strokeDashoffset: 0,
                        transition: {
                            duration: duration,
                            repeat: Number.POSITIVE_INFINITY,
                            ease: "linear",
                        },
                    }}
                    style={{
                        transformOrigin: `${center}px ${center}px`,
                        transform: "rotate(-90deg)",
                    }}
                />
            </svg>
        </div>
    )
}