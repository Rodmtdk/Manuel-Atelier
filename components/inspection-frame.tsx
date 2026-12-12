'use client'

import './inspection-frame.css'
import { useRef, type PointerEvent, type ReactNode } from 'react'

export function InspectionFrame({ children, className, label }: { children: ReactNode; className: string; label?: string }) {
  const frame = useRef<HTMLDivElement>(null)
  function move(event: PointerEvent<HTMLDivElement>) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width))
    const y = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height))
    const style = event.currentTarget.style
    style.setProperty('--pitch', `${(0.5 - y) * 6}deg`)
    style.setProperty('--yaw', `${(x - 0.5) * 8}deg`)
    style.setProperty('--glint', `${x * 100}%`)
    style.setProperty('--shift', `${(x - 0.5) * -1.8}%`)
    event.currentTarget.dataset.tracking = 'true'
  }
  function reset() { if (frame.current) delete frame.current.dataset.tracking }
  return <div ref={frame} className={`inspection-stage ${className}`} onPointerMove={move} onPointerDown={move} onPointerLeave={reset} onPointerCancel={reset} onPointerUp={e => { if (e.pointerType !== 'mouse') reset() }}>
    <div className="inspection-mount">
      <div className="inspection-window">{children}</div>
      {label && <span aria-hidden="true" className="inspection-stamp font-mono">{label}</span>}
      <span className="inspection-scale" aria-hidden="true" />
    </div>
  </div>
}
