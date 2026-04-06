"use client"

import { useEffect, useRef } from 'react'

export default function BehavioralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let W = canvas.offsetWidth
    let H = canvas.offsetHeight
    canvas.width = W * dpr
    canvas.height = H * dpr
    ctx.scale(dpr, dpr)

    let t = 0
    let raf: number

    // App nodes — these represent digital applications
    const apps = [
      { label: 'Slack',       x: 0.2, y: 0.25, color: '#4F6EF7', r: 28 },
      { label: 'Chrome',      x: 0.5, y: 0.15, color: '#06B6D4', r: 24 },
      { label: 'Notion',      x: 0.78, y: 0.28, color: '#8B5CF6', r: 26 },
      { label: 'VS Code',     x: 0.15, y: 0.58, color: '#10B981', r: 22 },
      { label: 'Figma',       x: 0.5, y: 0.5,  color: '#F59E0B', r: 30 },
      { label: 'Gmail',       x: 0.82, y: 0.55, color: '#EF4444', r: 22 },
      { label: 'Calendar',    x: 0.3, y: 0.78, color: '#4F6EF7', r: 20 },
      { label: 'Zoom',        x: 0.68, y: 0.78, color: '#06B6D4', r: 24 },
    ]

    // Data stream particles traveling between apps
    type Particle = {
      fromIdx: number
      toIdx: number
      progress: number
      speed: number
      color: string
      size: number
    }
    const particles: Particle[] = []

    // Connection pairs (SSR: stay-switch-return)
    const connections = [
      [0, 4], [4, 2], [2, 1], [1, 4], [4, 3],
      [3, 6], [5, 4], [4, 7], [7, 5], [0, 1]
    ]

    // Spawn particles on connections
    function spawnParticle() {
      const conn = connections[Math.floor(Math.random() * connections.length)]
      particles.push({
        fromIdx: conn[0],
        toIdx: conn[1],
        progress: 0,
        speed: 0.005 + Math.random() * 0.008,
        color: apps[conn[0]].color,
        size: 2 + Math.random() * 2
      })
    }

    // SSR detection highlight state
    let ssrPulse = 0
    let ssrTarget = 4 // Figma — the hub app
    let ssrTimer = 0

    function draw() {
      ctx.clearRect(0, 0, W, H)
      t += 0.008

      // Background: very subtle grid
      ctx.strokeStyle = 'rgba(79,110,247,0.04)'
      ctx.lineWidth = 0.5
      for (let x = 0; x < W; x += 40) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke()
      }
      for (let y = 0; y < H; y += 40) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke()
      }

      // Compute actual pixel positions (apps float gently)
      const positions = apps.map((app, i) => ({
        x: app.x * W + Math.sin(t * 0.6 + i * 1.1) * 8,
        y: app.y * H + Math.cos(t * 0.5 + i * 0.9) * 6,
      }))

      // Draw connection lines (faint)
      connections.forEach(([a, b]) => {
        const p1 = positions[a]
        const p2 = positions[b]
        ctx.beginPath()
        ctx.moveTo(p1.x, p1.y)
        
        // Curved bezier for organic feel
        const mx = (p1.x + p2.x) / 2 + (Math.random() - 0.5) * 20
        const my = (p1.y + p2.y) / 2 - 20
        ctx.quadraticCurveTo(mx, my, p2.x, p2.y)
        ctx.strokeStyle = 'rgba(79,110,247,0.08)'
        ctx.lineWidth = 1
        ctx.stroke()
      })

      // Spawn new particles periodically
      if (Math.random() < 0.06) spawnParticle()

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.progress += p.speed
        if (p.progress >= 1) { particles.splice(i, 1); continue }

        const from = positions[p.fromIdx]
        const to = positions[p.toIdx]
        const ease = p.progress < 0.5
          ? 2 * p.progress * p.progress
          : -1 + (4 - 2 * p.progress) * p.progress

        const x = from.x + (to.x - from.x) * ease
        const y = from.y + (to.y - from.y) * ease

        // Glow effect
        ctx.beginPath()
        ctx.arc(x, y, p.size + 4, 0, Math.PI * 2)
        ctx.fillStyle = p.color + '20'
        ctx.fill()

        // Core particle
        ctx.beginPath()
        ctx.arc(x, y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.fill()
      }

      // SSR Detection pulse on hub app
      ssrTimer++
      if (ssrTimer > 180) { ssrPulse = 1; ssrTimer = 0 }
      if (ssrPulse > 0) {
        ssrPulse -= 0.015
        const pos = positions[ssrTarget]
        const pulseR = apps[ssrTarget].r + (1 - ssrPulse) * 40
        ctx.beginPath()
        ctx.arc(pos.x, pos.y, pulseR, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(79,110,247,${Math.max(ssrPulse * 0.4, 0)})`
        ctx.lineWidth = 2
        ctx.stroke()
        
        // SSR label appears during pulse
        if (ssrPulse > 0.3) {
          ctx.fillStyle = `rgba(79,110,247,${ssrPulse})`
          ctx.font = 'bold 10px Inter, sans-serif'
          ctx.textAlign = 'center'
          ctx.fillText('SSR Detected', pos.x, pos.y - apps[ssrTarget].r - 16)
        }
      }

      // Draw app nodes
      apps.forEach((app, i) => {
        const pos = positions[i]
        const isHub = i === ssrTarget

        // Outer glow ring
        ctx.beginPath()
        ctx.arc(pos.x, pos.y, app.r + 8, 0, Math.PI * 2)
        ctx.fillStyle = app.color + '15'
        ctx.fill()

        // Main circle
        ctx.beginPath()
        ctx.arc(pos.x, pos.y, app.r, 0, Math.PI * 2)
        ctx.fillStyle = isHub ? app.color : app.color + 'E0'
        ctx.fill()

        // Border
        ctx.beginPath()
        ctx.arc(pos.x, pos.y, app.r, 0, Math.PI * 2)
        ctx.strokeStyle = 'rgba(255,255,255,0.4)'
        ctx.lineWidth = 1.5
        ctx.stroke()

        // Label
        ctx.fillStyle = '#FFFFFF'
        ctx.font = `${Math.floor(app.r * 0.38)}px Inter, sans-serif`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(app.label, pos.x, pos.y)
      })

      // HUD overlay — "LIVE ANALYSIS" badge top right
      const hudX = W - 16
      const hudY = 16
      ctx.fillStyle = 'rgba(255,255,255,0.9)'
      roundRect(ctx, hudX - 110, hudY, 108, 24, 12)
      ctx.fill()
      ctx.fillStyle = '#10B981'
      ctx.beginPath()
      ctx.arc(hudX - 100, hudY + 12, 4, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#0F172A'
      ctx.font = 'bold 10px Inter, sans-serif'
      ctx.textAlign = 'left'
      ctx.textBaseline = 'middle'
      ctx.fillText('LIVE ANALYSIS', hudX - 90, hudY + 12)

      // Particle count HUD
      ctx.fillStyle = 'rgba(255,255,255,0.85)'
      roundRect(ctx, 16, 16, 140, 24, 12)
      ctx.fill()
      ctx.fillStyle = '#4F6EF7'
      ctx.font = 'bold 10px Inter, sans-serif'
      ctx.textAlign = 'left'
      ctx.fillText(
        `${particles.length} behavioral signals`, 
        26, 28
      )

      raf = requestAnimationFrame(draw)
    }

    function roundRect(
      ctx: CanvasRenderingContext2D, 
      x: number, y: number, w: number, h: number, r: number
    ) {
      ctx.beginPath()
      ctx.moveTo(x + r, y)
      ctx.lineTo(x + w - r, y)
      ctx.quadraticCurveTo(x + w, y, x + w, y + r)
      ctx.lineTo(x + w, y + h - r)
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
      ctx.lineTo(x + r, y + h)
      ctx.quadraticCurveTo(x, y + h, x, y + h - r)
      ctx.lineTo(x, y + r)
      ctx.quadraticCurveTo(x, y, x + r, y)
      ctx.closePath()
    }

    // Handle resize
    const ro = new ResizeObserver(() => {
      W = canvas.offsetWidth
      H = canvas.offsetHeight
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.scale(dpr, dpr)
    })
    ro.observe(canvas)

    draw()
    return () => { cancelAnimationFrame(raf); ro.disconnect() }
  }, [])

  return (
    <div className="relative w-full h-full min-h-[320px] md:min-h-[520px]
      rounded-2xl overflow-hidden border border-[#E2E8F0]
      bg-white shadow-[0_24px_80px_-12px_rgba(79,110,247,0.15)]"
      style={{
        background: 'linear-gradient(135deg, #FAFBFF 0%, #F0F4FF 100%)'
      }}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ display: 'block' }}
      />
    </div>
  )
}
