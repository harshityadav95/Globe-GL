import React from 'react'

type ControlDef =
  | ({ type: 'number' | 'range'; min?: number; max?: number; step?: number; default: number })
  | ({ type: 'checkbox'; default: boolean })
  | ({ type: 'select'; options: { label: string; value: any }[]; default: any })
  | ({ type: 'color'; default: string })
  | ({ type: 'text'; default: string })

type Schema = Record<string, ControlDef>

export default function ControlsPanel({
  schema,
  values,
  onChange
}: {
  schema: Schema
  values: Record<string, any>
  onChange: (key: string, value: any) => void
}) {
  if (!schema) return null
  return (
    <div className="controls">
      {Object.entries(schema).map(([key, def]) => {
        const val = values[key] ?? (def as any).default
        if (def.type === 'checkbox') {
          return (
            <div className="control" key={key}>
              <label>{key}</label>
              <div className="row">
                <input type="checkbox" checked={!!val} onChange={e => onChange(key, e.target.checked)} />
              </div>
            </div>
          )
        }
        if (def.type === 'select') {
          return (
            <div className="control" key={key}>
              <label>{key}</label>
              <select value={val} onChange={e => onChange(key, e.target.value)}>
                {def.options.map(opt => <option key={opt.label} value={opt.value}>{opt.label}</option>)}
              </select>
            </div>
          )
        }
        if (def.type === 'color') {
          return (
            <div className="control" key={key}>
              <label>{key}</label>
              <input type="color" value={val} onChange={e => onChange(key, e.target.value)} />
            </div>
          )
        }
        if (def.type === 'text') {
          return (
            <div className="control" key={key}>
              <label>{key}</label>
              <input type="text" value={val} onChange={e => onChange(key, e.target.value)} />
            </div>
          )
        }
        // number/range
        const isRange = def.type === 'range'
        return (
          <div className="control" key={key}>
            <label>{key}</label>
            <div className="row">
              {isRange ? (
                <>
                  <input type="range"
                         value={val}
                         min={def.min ?? 0}
                         max={def.max ?? 1}
                         step={def.step ?? 0.01}
                         onChange={e => onChange(key, Number(e.target.value))}/>
                  <div className="value">{val}</div>
                </>
              ) : (
                <input type="number"
                       value={val}
                       min={def.min}
                       max={def.max}
                       step={def.step}
                       onChange={e => onChange(key, Number(e.target.value))}/>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
