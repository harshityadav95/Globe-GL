import { useEffect, useRef, useState } from 'react'

export function throttle<T extends (...args: any[]) => any>(fn: T, wait = 100) {
  let last = 0
  let timeout: number | undefined
  let lastArgs: any[] | null = null

  const invoke = (ctx: any, args: any[]) => {
    last = Date.now()
    fn.apply(ctx, args)
  }

  const throttled = function (this: any, ...args: any[]) {
    const now = Date.now()
    const remaining = wait - (now - last)
    lastArgs = args
    if (remaining <= 0 || remaining > wait) {
      if (timeout) {
        window.clearTimeout(timeout)
        timeout = undefined
      }
      invoke(this, args)
    } else if (!timeout) {
      timeout = window.setTimeout(() => {
        timeout = undefined
        invoke(throttled, lastArgs || [])
      }, remaining)
    }
  } as T

  return throttled
}

export function debounce<T extends (...args: any[]) => any>(fn: T, wait = 200) {
  let t: number | undefined
  const debounced = function (this: any, ...args: any[]) {
    if (t) window.clearTimeout(t)
    t = window.setTimeout(() => fn.apply(this, args), wait)
  } as T & { cancel: () => void }
  debounced.cancel = () => { if (t) { window.clearTimeout(t); t = undefined } }
  return debounced
}

export function useDebouncedValue<T>(value: T, delay = 200): T {
  const [v, setV] = useState<T>(value)
  useEffect(() => {
    const t = window.setTimeout(() => setV(value), delay)
    return () => window.clearTimeout(t)
  }, [value, delay])
  return v
}

export function usePageVisibility(onShow?: () => void, onHide?: () => void) {
  const showRef = useRef(onShow)
  const hideRef = useRef(onHide)
  useEffect(() => { showRef.current = onShow }, [onShow])
  useEffect(() => { hideRef.current = onHide }, [onHide])

  useEffect(() => {
    const handler = () => {
      if (document.visibilityState === 'hidden') {
        hideRef.current && hideRef.current()
      } else {
        showRef.current && showRef.current()
      }
    }
    document.addEventListener('visibilitychange', handler)
    return () => document.removeEventListener('visibilitychange', handler)
  }, [])
}

/**
 * Memoize a function by a computed key from args (string|number).
 * Useful to avoid regenerating large datasets when unrelated controls change.
 */
export function memoizeBy<TArgs extends any[], TResult>(
  keyFn: (...args: TArgs) => string | number,
  fn: (...args: TArgs) => TResult
): (...args: TArgs) => TResult {
  const cache = new Map<string | number, TResult>()
  return (...args: TArgs) => {
    const key = keyFn(...args)
    if (cache.has(key)) return cache.get(key)! as TResult
    const res = fn(...args)
    cache.set(key, res)
    return res
  }
}

/** Clamp utility */
export function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n))
}
