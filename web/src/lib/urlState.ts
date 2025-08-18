export type UrlState = { ex?: string | null; cfg?: Record<string, any> | null };

function safeParse(json: string | null): any | null {
  if (!json) return null;
  try { return JSON.parse(json); } catch { return null; }
}

export function readUrlState(): UrlState {
  if (typeof window === 'undefined') return {};
  const sp = new URLSearchParams(window.location.search);
  const ex = sp.get('ex');
  const cfgStr = sp.get('cfg');
  let cfg: Record<string, any> | null = null;
  if (cfgStr) {
    try {
      cfg = safeParse(decodeURIComponent(cfgStr));
    } catch {
      cfg = null;
    }
  }
  return { ex, cfg };
}

let writeTimer: number | undefined;
export function writeUrlState(ex: string | null, cfg: Record<string, any>): void {
  if (typeof window === 'undefined') return;
  if (writeTimer) window.clearTimeout(writeTimer as any);
  writeTimer = window.setTimeout(() => {
    const sp = new URLSearchParams(window.location.search);
    if (ex) sp.set('ex', ex); else sp.delete('ex');
    const cfgStr = encodeURIComponent(JSON.stringify(cfg || {}));
    if (cfgStr !== encodeURIComponent('{}')) sp.set('cfg', cfgStr); else sp.delete('cfg');
    const next = window.location.pathname + (sp.toString() ? '?' + sp.toString() : '');
    window.history.replaceState(null, '', next);
  }, 150) as unknown as number;
}
