import { useCallback, useEffect, useRef, useState } from 'react'

const TIMELINE = {
  CONVERGE_END: 2.35,
  LOCK_END: 3.45,
  BREACH_START: 3.45,
  REVEAL_TRIGGER: 4.15,
  BREACH_END: 4.8,
}

const STAR_COUNT = 340

const clamp01 = (v) => Math.max(0, Math.min(1, v))
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp01(t), 3)
const easeInOutQuart = (t) => {
  const x = clamp01(t)
  return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2
}
const easeInExpo = (t) => {
  const x = clamp01(t)
  return x === 0 ? 0 : Math.pow(2, 10 * x - 10)
}

/**
 * Extracts a scalloped outer-rim silhouette buffer from the emblem's alpha channel
 * so the rim-light pulse traces the exact metallic contour.
 */
function buildEmblemRimBuffer(img) {
  const size = 512
  const off = document.createElement('canvas')
  off.width = size
  off.height = size
  const octx = off.getContext('2d')
  if (!octx) return null

  octx.drawImage(img, 0, 0, size, size)
  const data = octx.getImageData(0, 0, size, size)
  const px = data.data

  const alpha = new Uint8Array(size * size)
  for (let i = 0; i < alpha.length; i++) {
    alpha[i] = px[i * 4 + 3]
  }

  const out = octx.createImageData(size, size)
  const opx = out.data

  for (let y = 2; y < size - 2; y++) {
    for (let x = 2; x < size - 2; x++) {
      const idx = y * size + x
      const a = alpha[idx]
      if (a < 25) continue

      let minNeighbor = 255
      for (let dy = -3; dy <= 3; dy += 2) {
        for (let dx = -3; dx <= 3; dx += 2) {
          const na = alpha[(y + dy) * size + (x + dx)]
          if (na < minNeighbor) minNeighbor = na
        }
      }

      const edgeStrength = Math.max(0, a - minNeighbor)
      if (edgeStrength > 12) {
        const p = idx * 4
        opx[p] = 225
        opx[p + 1] = 242
        opx[p + 2] = 255
        opx[p + 3] = Math.min(255, edgeStrength * 1.45)
      }
    }
  }

  octx.putImageData(out, 0, 0)
  return off
}

function drawNebulaGlow(ctx, x, y, radius, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius)
  g.addColorStop(0, color)
  g.addColorStop(1, 'transparent')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, Math.PI * 2)
  ctx.fill()
}

function drawVaporTrail(ctx, jet) {
  const pts = jet.trail
  if (pts.length < 2) return
  const isGold = jet.colorTone === 'gold'

  ctx.save()
  ctx.globalCompositeOperation = 'lighter'

  for (let i = 1; i < pts.length; i++) {
    const p0 = pts[i - 1]
    const p1 = pts[i]
    const ratio = i / pts.length
    const a = Math.pow(ratio, 1.8) * 0.52 * p1.alpha

    ctx.strokeStyle = isGold
      ? `rgba(243, 213, 141, ${a * 0.9})`
      : `rgba(200, 216, 234, ${a * 0.95})`
    ctx.lineWidth = 1.2 + ratio * 3.4
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(p0.cx, p0.cy)
    ctx.lineTo(p1.cx, p1.cy)
    ctx.stroke()

    ctx.strokeStyle = `rgba(225, 244, 255, ${a * 0.45})`
    ctx.lineWidth = 0.6 + ratio * 1.3
    ctx.beginPath()
    ctx.moveTo(p0.lx, p0.ly)
    ctx.lineTo(p1.lx, p1.ly)
    ctx.moveTo(p0.rx, p0.ry)
    ctx.lineTo(p1.rx, p1.ry)
    ctx.stroke()
  }

  ctx.restore()
}

function drawFighterJet(ctx, jet) {
  ctx.save()
  ctx.translate(jet.x, jet.y)
  ctx.rotate(jet.angle)
  ctx.scale(jet.scale, jet.scale)
  ctx.globalAlpha = jet.alpha

  const burnerGrad = ctx.createLinearGradient(-34, 0, -10, 0)
  burnerGrad.addColorStop(0, 'transparent')
  burnerGrad.addColorStop(
    0.5,
    jet.colorTone === 'gold' ? 'rgba(214, 160, 52, 0.78)' : 'rgba(200, 216, 234, 0.78)'
  )
  burnerGrad.addColorStop(1, '#ffffff')
  ctx.fillStyle = burnerGrad
  ctx.beginPath()
  ctx.moveTo(-11, -3.2)
  ctx.lineTo(-34 - Math.random() * 5, 0)
  ctx.lineTo(-11, 3.2)
  ctx.closePath()
  ctx.fill()

  const metalGrad = ctx.createLinearGradient(-14, -14, 20, 14)
  metalGrad.addColorStop(0, '#4F607A')
  metalGrad.addColorStop(0.45, '#CFDFF2')
  metalGrad.addColorStop(1, '#798DA8')

  ctx.fillStyle = metalGrad
  ctx.beginPath()
  ctx.moveTo(22, 0)
  ctx.lineTo(7, -3.5)
  ctx.lineTo(-7, -16)
  ctx.lineTo(-12, -14.5)
  ctx.lineTo(-9, -4)
  ctx.lineTo(-15, -7)
  ctx.lineTo(-16, -2.5)
  ctx.lineTo(-12, 0)
  ctx.lineTo(-16, 2.5)
  ctx.lineTo(-15, 7)
  ctx.lineTo(-9, 4)
  ctx.lineTo(-12, 14.5)
  ctx.lineTo(-7, 16)
  ctx.lineTo(7, 3.5)
  ctx.closePath()
  ctx.fill()

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)'
  ctx.lineWidth = 0.8
  ctx.stroke()

  ctx.fillStyle = '#9BE8FF'
  ctx.beginPath()
  ctx.ellipse(7, 0, 5.2, 1.7, 0, 0, Math.PI * 2)
  ctx.fill()

  ctx.restore()
}

export default function VaayuSpaceCanvas({
  logoSrc,
  videoSrc,
  replaySignal,
  revealed,
  onReveal,
}) {
  const canvasRef = useRef(null)
  const warpRef = useRef(null)
  const onRevealRef = useRef(onReveal)

  useEffect(() => {
    onRevealRef.current = onReveal
  }, [onReveal])

  const [hud, setHud] = useState(() => {
    const conn =
      typeof navigator !== 'undefined'
        ? navigator.connection || navigator.mozConnection || navigator.webkitConnection
        : null
    const isSlow = Boolean(
      conn && (conn.saveData || conn.effectiveType === '2g' || conn.effectiveType === 'slow-2g')
    )
    return {
      progress: 0,
      reticleState: 'is-active',
      fallbackMode: isSlow,
    }
  })

  const stateRef = useRef({
    mode: revealed ? 'space' : 'loading',
    sequenceElapsed: 0,
    totalTime: 0,
    width: typeof window !== 'undefined' ? window.innerWidth : 1280,
    height: typeof window !== 'undefined' ? window.innerHeight : 800,
    pointer: { x: 0, y: 0, tx: 0, ty: 0 },
    scrollBoost: 0,
    lastScrollY: 0,
    stars: [],
    jets: [],
    vaporMotes: [],
    emblemReady: false,
    rimBuffer: null,
    emblemImg: null,
  })

  const completeSequence = useCallback(() => {
    const st = stateRef.current
    if (st.mode === 'space') return
    st.mode = 'space'
    if (warpRef.current) warpRef.current.style.opacity = '0'
    onRevealRef.current()
  }, [])

  // Handle replay signal from parent
  useEffect(() => {
    if (replaySignal === 0) return
    const st = stateRef.current
    st.mode = 'loading'
    st.sequenceElapsed = 0
    st.vaporMotes.length = 0
    const radiusMax = Math.hypot(st.width, st.height) * 0.72
    const emblemRadius = Math.min(st.width * 0.68, st.height * 0.58, 430) * 0.5
    st.jets.forEach((jet, i) => {
      const baseAngle = (i / 8) * Math.PI * 2 + (i % 2 === 0 ? 0.16 : -0.16)
      const startDist = radiusMax * (0.95 + (i % 3) * 0.12)
      jet.trail = []
      jet.x = Math.cos(baseAngle) * startDist
      jet.y = Math.sin(baseAngle) * startDist
      jet.orbitRadius = emblemRadius * 1.24
      jet.alpha = 1
    })
  }, [replaySignal])

  // Escape key skips sequence cleanly
  useEffect(() => {
    if (revealed) return
    function onKeyDown(e) {
      if (e.key === 'Escape') completeSequence()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [revealed, completeSequence])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return undefined

    const st = stateRef.current
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced && st.mode === 'loading') {
      completeSequence()
    }

    // Load emblem image for rim-light pulse & push-through
    const img = new Image()
    img.src = logoSrc
    st.emblemImg = img
    img.onload = () => {
      st.emblemReady = true
      st.rimBuffer = buildEmblemRimBuffer(img)
    }

    function initStars() {
      st.stars.length = 0
      for (let i = 0; i < STAR_COUNT; i++) {
        st.stars.push({
          x: (Math.random() - 0.5) * 2.2,
          y: (Math.random() - 0.5) * 2.2,
          z: Math.random() * 1.0 + 0.06,
          size: Math.random() * 2.0 + 0.6,
          hue: Math.random() < 0.28 ? 42 : Math.random() < 0.68 ? 204 : 218,
          sat: Math.random() < 0.5 ? 72 : 26,
          twinklePhase: Math.random() * Math.PI * 2,
        })
      }
    }

    function createSquadron() {
      st.jets.length = 0
      st.vaporMotes.length = 0
      const count = 8
      const radiusMax = Math.hypot(st.width, st.height) * 0.72
      const emblemRadius = Math.min(st.width * 0.68, st.height * 0.58, 430) * 0.5

      for (let i = 0; i < count; i++) {
        const baseAngle = (i / count) * Math.PI * 2 + (i % 2 === 0 ? 0.16 : -0.16)
        const startDist = radiusMax * (0.95 + (i % 3) * 0.12)
        const spiralTwist = (i % 2 === 0 ? 1 : -1) * (1.2 + (i % 3) * 0.2)

        st.jets.push({
          id: i,
          baseAngle,
          startDist,
          spiralTwist,
          orbitRadius: emblemRadius * 1.24,
          speedBias: 0.93 + (i % 4) * 0.04,
          colorTone: i % 2 === 0 ? 'cyan' : 'gold',
          trail: [],
          x: Math.cos(baseAngle) * startDist,
          y: Math.sin(baseAngle) * startDist,
          angle: baseAngle + Math.PI,
          scale: 1,
          alpha: 1,
        })
      }
    }

    function handleResize() {
      st.width = window.innerWidth
      st.height = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(st.width * dpr)
      canvas.height = Math.floor(st.height * dpr)
      canvas.style.width = `${st.width}px`
      canvas.style.height = `${st.height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function onPointerMove(e) {
      st.pointer.tx = (e.clientX / Math.max(st.width, 1) - 0.5) * 2
      st.pointer.ty = (e.clientY / Math.max(st.height, 1) - 0.5) * 2
    }

    function onScroll() {
      const y = window.scrollY || 0
      const delta = Math.abs(y - st.lastScrollY)
      st.lastScrollY = y
      st.scrollBoost = Math.min(0.45, st.scrollBoost + delta * 0.0018)
    }

    handleResize()
    initStars()
    createSquadron()

    window.addEventListener('resize', handleResize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    let rafId = 0
    let lastTime = performance.now()
    let hudTick = 0

    function tick(now) {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now
      st.totalTime += dt
      st.scrollBoost = Math.max(0, st.scrollBoost - dt * 1.4)

      st.pointer.x += (st.pointer.tx - st.pointer.x) * Math.min(1, dt * 4.5)
      st.pointer.y += (st.pointer.ty - st.pointer.y) * Math.min(1, dt * 4.5)

      let warpFactor = st.scrollBoost * 0.55
      if (st.mode === 'loading') {
        st.sequenceElapsed += dt
        const breachP = clamp01(
          (st.sequenceElapsed - TIMELINE.BREACH_START) /
            (TIMELINE.BREACH_END - TIMELINE.BREACH_START)
        )
        warpFactor = breachP > 0 ? Math.sin(breachP * Math.PI * 0.85) : 0
      }

      // Render Deep Space & Aviation Stratosphere Backdrop
      const cx = st.width * 0.5
      const cy = st.height * 0.5
      const heroBlend =
        st.mode === 'space'
          ? clamp01(1 - (window.scrollY || 0) / Math.max(st.height * 0.9, 1))
          : 0
      const isDesktop = st.width >= 1024
      const spotX =
        st.mode === 'loading'
          ? cx
          : isDesktop
            ? cx + st.width * 0.22 * heroBlend
            : cx
      const spotY =
        st.mode === 'loading'
          ? cy
          : isDesktop
            ? cy
            : cy - st.height * 0.08 * heroBlend

      const bgGrad = ctx.createRadialGradient(
        spotX + st.pointer.x * 28,
        spotY + st.pointer.y * 20,
        16,
        spotX,
        spotY,
        Math.max(st.width, st.height) * 0.88
      )
      bgGrad.addColorStop(0, warpFactor > 0.1 ? '#285EA6' : '#1F4E8C')
      bgGrad.addColorStop(0.52, '#0A1D42')
      bgGrad.addColorStop(1, '#061126')
      ctx.fillStyle = bgGrad
      ctx.fillRect(0, 0, st.width, st.height)

      drawNebulaGlow(
        ctx,
        spotX + st.pointer.x * 18,
        spotY + st.pointer.y * 14,
        Math.min(st.width, st.height) * 0.56,
        'rgba(31, 78, 140, 0.34)'
      )

      const speedZ = prefersReduced ? 0.01 : 0.035 + warpFactor * 2.5
      const spread = Math.max(st.width, st.height) * 0.62

      for (let i = 0; i < st.stars.length; i++) {
        const s = st.stars[i]
        const prevZ = s.z
        s.z -= speedZ * dt
        if (s.z <= 0.025) {
          s.z = 1.0
          s.x = (Math.random() - 0.5) * 2.2
          s.y = (Math.random() - 0.5) * 2.2
          continue
        }

        const px = cx + (s.x / s.z) * spread - st.pointer.x * (1 - s.z) * 24
        const py = cy + (s.y / s.z) * spread - st.pointer.y * (1 - s.z) * 18
        if (px < -80 || px > st.width + 80 || py < -80 || py > st.height + 80) continue

        const depthAlpha = clamp01((1 - s.z) * 1.3)
        const twinkle = 0.72 + 0.28 * Math.sin(st.totalTime * 2.2 + s.twinklePhase)
        const alpha = Math.min(1, depthAlpha * twinkle * 1.1)

        if (warpFactor > 0.06 && !prefersReduced) {
          const prevX = cx + (s.x / (prevZ + warpFactor * 0.085)) * spread
          const prevY = cy + (s.y / (prevZ + warpFactor * 0.085)) * spread
          ctx.strokeStyle = `hsla(${s.hue}, ${s.sat}%, 88%, ${alpha * 0.85})`
          ctx.lineWidth = s.size * (1.0 + warpFactor * 1.6)
          ctx.lineCap = 'round'
          ctx.beginPath()
          ctx.moveTo(prevX, prevY)
          ctx.lineTo(px, py)
          ctx.stroke()
        } else {
          ctx.fillStyle = `hsla(${s.hue}, ${s.sat}%, 90%, ${alpha})`
          ctx.beginPath()
          ctx.arc(px, py, s.size * (0.65 + (1 - s.z) * 0.75), 0, Math.PI * 2)
          ctx.fill()
        }
      }

      if (st.mode === 'loading') {
        const t = st.sequenceElapsed
        const convergeP = clamp01(t / TIMELINE.CONVERGE_END)
        const breakawayP = clamp01((t - TIMELINE.CONVERGE_END) / 0.85)

        // Vapor motes
        for (let i = st.vaporMotes.length - 1; i >= 0; i--) {
          const m = st.vaporMotes[i]
          m.x += m.vx * dt
          m.y += m.vy * dt
          m.life -= m.decay * dt
          if (m.life <= 0) {
            st.vaporMotes.splice(i, 1)
            continue
          }
          ctx.fillStyle =
            m.tone === 'gold'
              ? `rgba(240, 198, 91, ${m.life * 0.35})`
              : `rgba(139, 224, 255, ${m.life * 0.38})`
          ctx.beginPath()
          ctx.arc(m.x, m.y, m.radius * (1.2 - m.life * 0.3), 0, Math.PI * 2)
          ctx.fill()
        }

        // 8 Fighter Jets
        if (t <= TIMELINE.CONVERGE_END + 0.9) {
          for (let i = 0; i < st.jets.length; i++) {
            const jet = st.jets[i]
            const prevX = jet.x
            const prevY = jet.y

            if (t <= TIMELINE.CONVERGE_END) {
              const p = easeOutCubic(clamp01(convergeP * jet.speedBias))
              const currentDist = jet.startDist * (1 - p) + jet.orbitRadius * p
              const currentAngle = jet.baseAngle + jet.spiralTwist * p
              jet.x = cx + Math.cos(currentAngle) * currentDist
              jet.y = cy + Math.sin(currentAngle) * currentDist
              jet.scale = 0.92 + 0.36 * (1 - p * 0.25)
              jet.alpha = clamp01(p * 4.5)
            } else {
              const b = easeInExpo(breakawayP)
              const tangentAngle =
                jet.baseAngle + jet.spiralTwist + (jet.spiralTwist > 0 ? 0.65 : -0.65)
              const dist = jet.orbitRadius + b * Math.max(st.width, st.height) * 0.78
              jet.x = cx + Math.cos(tangentAngle + b * 0.45) * dist
              jet.y = cy + Math.sin(tangentAngle + b * 0.45) * dist
              jet.scale = 1.08 - b * 0.45
              jet.alpha = clamp01(1 - breakawayP * 1.25)
            }

            const vx = (jet.x - prevX) / Math.max(dt, 0.001)
            const vy = (jet.y - prevY) / Math.max(dt, 0.001)
            if (Math.hypot(vx, vy) > 4) jet.angle = Math.atan2(vy, vx)

            const wingSpan = 16 * jet.scale
            const nx = -Math.sin(jet.angle)
            const ny = Math.cos(jet.angle)
            const tailX = jet.x - Math.cos(jet.angle) * 16 * jet.scale
            const tailY = jet.y - Math.sin(jet.angle) * 16 * jet.scale

            jet.trail.push({
              cx: tailX,
              cy: tailY,
              lx: tailX + nx * wingSpan,
              ly: tailY + ny * wingSpan,
              rx: tailX - nx * wingSpan,
              ry: tailY - ny * wingSpan,
              alpha: jet.alpha,
            })
            if (jet.trail.length > 48) jet.trail.shift()

            if (Math.random() < 0.5 && jet.alpha > 0.2 && st.vaporMotes.length < 220) {
              st.vaporMotes.push({
                x: tailX,
                y: tailY,
                vx: -vx * 0.08 + (Math.random() - 0.5) * 28,
                vy: -vy * 0.08 + (Math.random() - 0.5) * 28,
                life: 1,
                decay: 0.55 + Math.random() * 0.5,
                radius: 1.1 + Math.random() * 2.2,
                tone: jet.colorTone,
              })
            }

            drawVaporTrail(ctx, jet)
            if (jet.alpha > 0.02) drawFighterJet(ctx, jet)
          }
        }

        // Emblem lock, scalloped rim-light pulse & push-through
        if (st.emblemReady && st.emblemImg) {
          const baseSize = Math.min(st.width * 0.68, st.height * 0.56, 400)
          const lockP = clamp01((t - 1.95) / 0.55)
          const pulseP = clamp01((t - 2.38) / 0.98)
          const breachP = clamp01(
            (t - TIMELINE.BREACH_START) / (TIMELINE.BREACH_END - TIMELINE.BREACH_START)
          )

          let scale = 0.58 + 0.42 * easeOutCubic(convergeP)
          let alpha = clamp01((t - 0.3) / 1.3) * 0.92
          let blurPx = (1 - easeOutCubic(lockP)) * 10

          if (t >= 2.35) {
            alpha = 1
            blurPx = 0
          }
          if (breachP > 0) {
            const warpCurve = easeInOutQuart(breachP)
            scale = 1.0 + Math.pow(warpCurve, 2.35) * 12.0
            alpha = clamp01(1 - Math.max(0, breachP - 0.52) / 0.38)
            blurPx = warpCurve * 6.0
          }

          if (alpha > 0.01) {
            const drawSize = baseSize * scale
            if (breachP > 0.04) {
              ctx.save()
              ctx.globalCompositeOperation = 'screen'
              for (let s = 4; s >= 1; s--) {
                const lagScale = drawSize * (1 - s * 0.048 * easeOutCubic(breachP))
                ctx.globalAlpha = alpha * (0.09 / s) * breachP
                ctx.drawImage(
                  st.emblemImg,
                  cx - lagScale * 0.5,
                  cy - lagScale * 0.5,
                  lagScale,
                  lagScale
                )
              }
              ctx.restore()
            }

            ctx.save()
            ctx.globalAlpha = alpha
            if (blurPx > 0.4 && 'filter' in ctx) {
              ctx.filter = `blur(${blurPx.toFixed(1)}px)`
            }
            ctx.drawImage(
              st.emblemImg,
              cx - drawSize * 0.5,
              cy - drawSize * 0.5,
              drawSize,
              drawSize
            )
            ctx.restore()

            if (pulseP > 0 && pulseP < 1 && st.rimBuffer) {
              const ringIntensity = Math.sin(pulseP * Math.PI)
              const waveRadius = drawSize * (0.43 + pulseP * 0.24)
              ctx.save()
              ctx.globalCompositeOperation = 'lighter'
              ctx.strokeStyle = `rgba(139, 224, 255, ${(1 - pulseP) * 0.65})`
              ctx.lineWidth = 2.4 * (1 - pulseP * 0.5)
              ctx.beginPath()
              ctx.arc(cx, cy, waveRadius, 0, Math.PI * 2)
              ctx.stroke()

              ctx.strokeStyle = `rgba(240, 198, 91, ${(1 - pulseP) * 0.48})`
              ctx.lineWidth = 1.4
              ctx.beginPath()
              ctx.arc(cx, cy, waveRadius * 0.94, 0, Math.PI * 2)
              ctx.stroke()

              ctx.globalAlpha = ringIntensity * 0.95
              ctx.drawImage(
                st.rimBuffer,
                cx - drawSize * 0.5,
                cy - drawSize * 0.5,
                drawSize,
                drawSize
              )

              const sweepOffset = (pulseP * 2 - 1) * drawSize * 0.55
              ctx.beginPath()
              ctx.arc(cx, cy, drawSize * 0.42, 0, Math.PI * 2)
              ctx.clip()
              const glintGrad = ctx.createLinearGradient(
                cx + sweepOffset - 80,
                cy - drawSize * 0.4,
                cx + sweepOffset + 80,
                cy + drawSize * 0.4
              )
              glintGrad.addColorStop(0, 'transparent')
              glintGrad.addColorStop(0.5, `rgba(255, 244, 210, ${ringIntensity * 0.42})`)
              glintGrad.addColorStop(1, 'transparent')
              ctx.fillStyle = glintGrad
              ctx.fillRect(cx - drawSize * 0.5, cy - drawSize * 0.5, drawSize, drawSize)
              ctx.restore()
            }
          }
        }

        // Update HUD state throttled (~18fps for clean React updates)
        hudTick += dt
        if (hudTick > 0.055) {
          hudTick = 0
          const pct = Math.min(100, Math.round((t / TIMELINE.BREACH_END) * 100))
          const reticleState =
            t < 2.0 ? 'is-active' : t < TIMELINE.LOCK_END ? 'is-locked' : 'is-warping'
          setHud((prev) => ({
            ...prev,
            progress: pct,
            reticleState,
          }))
        }

        if (warpRef.current) {
          const breachP = clamp01(
            (t - TIMELINE.BREACH_START) / (TIMELINE.BREACH_END - TIMELINE.BREACH_START)
          )
          if (breachP > 0) {
            const bloom = Math.sin(breachP * Math.PI)
            warpRef.current.style.opacity = (bloom * 0.85).toFixed(3)
            warpRef.current.style.transform = `scale(${(0.9 + breachP * 0.8).toFixed(3)})`
          } else {
            warpRef.current.style.opacity = '0'
          }
        }

        if (t >= TIMELINE.REVEAL_TRIGGER) {
          onRevealRef.current()
        }
        if (t >= TIMELINE.BREACH_END) {
          completeSequence()
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [logoSrc, completeSequence])

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-screen w-screen"
      />
      <div
        ref={warpRef}
        aria-hidden="true"
        className="pointer-events-none fixed -inset-[10%] z-1 opacity-0 blur-2xl transition-opacity duration-200"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(195,232,255,0.06) 0%, rgba(139,224,255,0.16) 28%, rgba(230,179,85,0.1) 50%, transparent 74%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-2"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, transparent 56%, rgba(3,5,10,0.72) 100%)',
        }}
      />

      {/* Loading HUD Overlay */}
      {!revealed && (
        <div
          role="dialog"
          aria-label="Vaayu conference launch sequence"
          className="fixed inset-0 z-50 flex flex-col justify-between p-4 sm:p-8"
        >
          {/* Optional background video on fast connections if provided */}
          {videoSrc && !hud.fallbackMode && (
            <video
              src={videoSrc}
              autoPlay
              muted
              playsInline
              preload="metadata"
              onError={() => setHud((prev) => ({ ...prev, fallbackMode: true }))}
              className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-35"
            />
          )}

          <div className="flex items-center justify-end">
            <button
              type="button"
              aria-label="Skip intro"
              onClick={completeSequence}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#2A313C] bg-[#0B0E14]/80 text-[#DCE3EC]/80 transition-colors hover:border-[#C89B3C] hover:text-[#FDE6AA]"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                />
              </svg>
            </button>
          </div>

          {/* Center Rotating Tactical Reticle */}
          <div
            aria-hidden="true"
            className={`pointer-events-none fixed left-1/2 top-1/2 h-[min(56vmin,410px)] w-[min(56vmin,410px)] -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
              hud.reticleState === 'is-warping'
                ? 'scale-[2.4] opacity-0'
                : hud.reticleState === 'is-locked'
                  ? 'scale-95 opacity-95'
                  : 'scale-100 opacity-75'
            }`}
          >
            <svg viewBox="0 0 400 400" className="h-full w-full">
              <circle
                cx="200"
                cy="200"
                r="182"
                fill="none"
                stroke="rgba(139, 224, 255, 0.28)"
                strokeWidth="1"
                strokeDasharray="8 10"
                style={{
                  transformOrigin: '200px 200px',
                  animation: 'vaayuSpinSlow 24s linear infinite',
                }}
              />
              <circle
                cx="200"
                cy="200"
                r="154"
                fill="none"
                stroke="rgba(230, 179, 85, 0.36)"
                strokeWidth="1"
                strokeDasharray="42 18 6 18"
                style={{
                  transformOrigin: '200px 200px',
                  animation: 'vaayuSpinReverse 14s linear infinite',
                }}
              />
              <path
                d="M200 6 V22 M200 378 V394 M6 200 H22 M378 200 H394"
                stroke="rgba(255, 255, 255, 0.45)"
                strokeWidth="1.5"
              />
            </svg>
          </div>

          <div className="mx-auto w-full max-w-md pb-2">
            <div className="h-[2px] w-full overflow-hidden bg-white/10">
              <div
                className="h-full"
                style={{
                  width: `${hud.progress}%`,
                  background: 'linear-gradient(90deg, #8BE0FF, #FFFFFF 55%, #E6B355)',
                  transition: 'width 120ms linear',
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
