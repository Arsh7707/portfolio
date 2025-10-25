"use client"

export function Scanlines() {
  return (
    <div className="absolute inset-0 pointer-events-none z-50 opacity-10">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent animate-scan" />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, oklch(0.7 0.25 195 / 0.03) 2px, oklch(0.7 0.25 195 / 0.03) 4px)",
        }}
      />
    </div>
  )
}
