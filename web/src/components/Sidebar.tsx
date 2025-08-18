import React, { useEffect, useMemo, useRef, useState } from 'react'
import Fuse from 'fuse.js'
import { useDebouncedValue } from '../lib/perf'

type Item = { id: string; title: string; description: string; category: string; tags?: string[] }

export default function Sidebar({
  catalog,
  selectedId,
  onSelect
}: {
  catalog: Item[]
  selectedId: string | null
  onSelect: (id: string) => void
}) {
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebouncedValue(query, 150)
  const inputRef = useRef<HTMLInputElement | null>(null)

  const fuse = useMemo(() => new Fuse(catalog, {
    keys: ['title', 'description', 'tags'],
    threshold: 0.35,
    ignoreLocation: true
  }), [catalog])

  const filtered = useMemo(() => {
    const q = (debouncedQuery || '').trim().toLowerCase()
    if (!q) return catalog
    return fuse.search(q).map(r => r.item)
  }, [catalog, debouncedQuery, fuse])

  // Keyboard navigation across the flattened filtered list
  const flat = filtered
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    // Reset active index on filter change
    setActiveIndex(0)
  }, [debouncedQuery])

  useEffect(() => {
    if (!selectedId) return
    const idx = flat.findIndex(it => it.id === selectedId)
    if (idx >= 0) setActiveIndex(idx)
  }, [selectedId, flat])

  const onKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    const max = flat.length - 1
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex(i => Math.min(max, i + 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex(i => Math.max(0, i - 1))
    } else if (e.key === 'Home') {
      e.preventDefault()
      setActiveIndex(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      setActiveIndex(max)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (flat[activeIndex]) onSelect(flat[activeIndex].id)
    } else if (e.key === 'Escape') {
      e.preventDefault()
      setQuery('')
      inputRef.current?.blur()
    }
  }

  const byCat = useMemo(() => {
    const map = new Map<string, Item[]>()
    for (const it of filtered) {
      const k = it.category || 'Misc'
      if (!map.has(k)) map.set(k, [])
      map.get(k)!.push(it)
    }
    return Array.from(map.entries()).sort()
  }, [filtered])

  return (
    <div>
      <div className="search">
        <input
          ref={inputRef}
          type="text"
          className="search-input"
          placeholder="Search examples..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={onKeyDown}
        />
      </div>
      <div className="list">
        {flat.length === 0 && <div className="empty small">No results</div>}
        {byCat.map(([cat, items]) => (
          <div className="group" key={cat}>
            <div className="group-title">{cat}</div>
            {items.map(it => {
              const idx = flat.findIndex(x => x.id === it.id)
              const kbdActive = idx === activeIndex
              return (
                <button
                  key={it.id}
                  className={'item' + (selectedId === it.id ? ' active' : '') + (kbdActive ? ' kbd-active' : '')}
                  onClick={() => onSelect(it.id)}
                  title={it.description}
                >
                  {it.title}
                </button>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
