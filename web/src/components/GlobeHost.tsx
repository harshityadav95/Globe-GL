import React, { useEffect, useRef } from 'react'
import Globe from 'globe.gl'
import { usePageVisibility } from '../lib/perf'

type Props = {
  configure?: (globe: any) => void
}

export default function GlobeHost({ configure }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const globeRef = useRef<any>(null)
  const configureRef = useRef<Props['configure']>()
  useEffect(() => { configureRef.current = configure }, [configure])

  useEffect(() => {
    if (!containerRef.current) return
    const globe = Globe()(containerRef.current)
      .backgroundColor('rgba(0,0,0,0)')
      .showAtmosphere(true)
    globe.controls().autoRotate = true
    globe.controls().autoRotateSpeed = 0.35
    globeRef.current = globe

    const ro = new ResizeObserver(() => {
      globe.width(containerRef.current!.clientWidth)
      globe.height(containerRef.current!.clientHeight)
    })
    ro.observe(containerRef.current)

    // Attach WebGL context loss/restore listeners
    let cleanupCtx: (() => void) | null = null
    const attachCtxHandlers = () => {
      const canvas = containerRef.current?.querySelector('canvas') as HTMLCanvasElement | null
      if (!canvas) return
      const onLost = (e: Event) => {
        e.preventDefault()
        // pause autorotate while context is lost
        try { globe.controls().autoRotate = false } catch {}
      }
      const onRestored = () => {
        // re-apply latest configuration on context restore
        try { configureRef.current && globeRef.current && configureRef.current(globeRef.current) } catch {}
      }
      canvas.addEventListener('webglcontextlost', onLost as EventListener, false)
      canvas.addEventListener('webglcontextrestored', onRestored as EventListener, false)
      cleanupCtx = () => {
        canvas.removeEventListener('webglcontextlost', onLost as EventListener)
        canvas.removeEventListener('webglcontextrestored', onRestored as EventListener)
      }
    }
    // canvas may not be ready immediately
    const rafId = window.requestAnimationFrame(attachCtxHandlers)

    return () => {
      window.cancelAnimationFrame(rafId)
      ro.disconnect()
      if (cleanupCtx) cleanupCtx()
      // Cleanup canvas
      if (containerRef.current) {
        while (containerRef.current.firstChild) containerRef.current.removeChild(containerRef.current.firstChild)
      }
      globeRef.current = null
    }
  }, [])

  // Apply configuration changes safely
  useEffect(() => {
    if (!configure || !globeRef.current) return
    try { configure(globeRef.current) } catch (e) { console.error('Configure error', e) }
  }, [configure])

  // Pause autorotate when tab is hidden
  usePageVisibility(
    () => {
      const g = globeRef.current
      if (g?.controls) { try { g.controls().autoRotate = true } catch {} }
    },
    () => {
      const g = globeRef.current
      if (g?.controls) { try { g.controls().autoRotate = false } catch {} }
    }
  )

  return <div ref={containerRef} style={{ position: 'absolute', inset: 0 }} />
}
