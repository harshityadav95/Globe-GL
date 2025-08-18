import React, { useEffect, useMemo, useState } from 'react'
import Sidebar from './components/Sidebar'
import ControlsPanel from './components/ControlsPanel'
import GlobeHost from './components/GlobeHost'
import catalog from './examples/catalog'
import { useStore } from './state/store'
import { loadExample } from './lib/exampleLoader'
import { readUrlState, writeUrlState } from './lib/urlState'
import EmptyState from './components/EmptyState'
import { useDebouncedValue } from './lib/perf'

type ExampleModule = {
  meta: { id: string; title: string; description: string; category: string; tags?: string[] }
  controls: Record<string, any>
  apply: (globe: any, values: Record<string, any>) => void
}

export default function App() {
  const selectedId = useStore(s => s.selectedId)
  const values = useStore(s => s.values)
  const setValues = useStore(s => s.setValues)
  const setSelectedId = useStore(s => s.setSelectedId)

  const [mod, setMod] = useState<ExampleModule | null>(null)

  // Initialize selection from URL or fallback to first catalog item
  useEffect(() => {
    const url = readUrlState()
    if (url.ex) {
      setSelectedId(url.ex)
      if (url.cfg) setValues((prev) => ({ ...url.cfg, ...prev }))
    } else if (!selectedId) {
      setSelectedId(catalog[0]?.id ?? null)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Load module on selection
  useEffect(() => {
    let cancelled = false
    async function run() {
      if (!selectedId) { setMod(null); return }
      try {
        const m = await loadExample(selectedId)
        if (cancelled) return
        setMod(m as ExampleModule)
        // Initialize default control values if not already set
        const defaults: Record<string, any> = {}
        Object.entries((m as ExampleModule).controls || {}).forEach(([k, def]: any) => {
          if (def && 'default' in def) defaults[k] = def.default
        })
        setValues((prev) => ({ ...defaults, ...prev }))
      } catch (err) {
        console.error('Failed to load example', err)
        setMod(null)
      }
    }
    run()
    return () => { cancelled = true }
  }, [selectedId, setValues])

  const onChangeValue = (key: string, value: any) => {
    useStore.getState().setValue(key, value)
  }

  // Debounce values to avoid too-frequent re-application
  const debouncedValues = useDebouncedValue(values, 60)

  const configurator = useMemo(() => {
    if (!mod) return null
    return (globe: any) => {
      try {
        mod.apply(globe, debouncedValues)
      } catch (e) {
        console.error('Apply error:', e)
      }
    }
  }, [mod, debouncedValues])

  // Persist to URL (not debounced heavily; writeUrlState already debounces internally)
  useEffect(() => {
    if (!selectedId) return
    writeUrlState(selectedId, values)
  }, [selectedId, values])

  return (
    <div className="app-root">
      <header className="app-header">
        <div className="brand">Globe-GL Dashboard</div>
        <div className="header-actions">
          <a className="link" href="https://globe.gl/" target="_blank" rel="noreferrer">globe.gl</a>
          <a className="link" href="https://github.com/vasturiano/globe.gl" target="_blank" rel="noreferrer">repo</a>
        </div>
      </header>
      <div className="app-content">
        <aside className="sidebar">
          <Sidebar
            catalog={catalog}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </aside>
        <main className="preview">
          <GlobeHost configure={configurator || undefined} />
        </main>
      </div>
      <footer className="controls-dock">
        {mod ? (
          <ControlsPanel
            schema={mod.controls}
            values={values}
            onChange={onChangeValue}
          />
        ) : (
          <EmptyState title="No example selected" body="Choose an example from the sidebar or search to begin." />
        )}
      </footer>
    </div>
  )
}
