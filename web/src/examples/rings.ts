import { applyCommonControls, clamp } from '../lib/featureAdapters'

type ControlDef =
  | ({ type: 'range'; min?: number; max?: number; step?: number; default: number })
  | ({ type: 'checkbox'; default: boolean })
  | ({ type: 'color'; default: string })

const controls: Record<string, ControlDef> = {
  numRings: { type: 'range', min: 5, max: 2000, step: 5, default: 200 },
  maxRadius: { type: 'range', min: 0.5, max: 8, step: 0.1, default: 2.5 },
  propagationSpeed: { type: 'range', min: 0.1, max: 8, step: 0.1, default: 1.5 },
  repeatPeriod: { type: 'range', min: 200, max: 6000, step: 50, default: 1200 },
  color: { type: 'color', default: '#00e5ff' },
  autoRotate: { type: 'checkbox', default: true }
}

type Ring = { lat: number; lng: number; color: string }

function randRange(min: number, max: number) { return Math.random() * (max - min) + min }
function randLat() { return randRange(-70, 70) }
function randLng() { return randRange(-180, 180) }

function gen(n: number): Ring[] {
  const arr: Ring[] = []
  for (let i = 0; i < n; i++) arr.push({ lat: randLat(), lng: randLng(), color: controls.color.default })
  return arr
}

function apply(globe: any, values: Record<string, any>) {
  const n = clamp(Math.floor(values.numRings ?? 200), 1, 5000)
  const data = gen(n)
  const maxR = values.maxRadius ?? 2.5
  const speed = values.propagationSpeed ?? 1.5
  const period = values.repeatPeriod ?? 1200
  const color = values.color ?? controls.color.default

  globe
    .ringsData(data)
    .ringColor(() => color)
    .ringMaxRadius(() => maxR)
    .ringPropagationSpeed(() => speed)
    .ringRepeatPeriod(() => period)

  applyCommonControls(globe, values)
}

const meta = {
  id: 'rings',
  title: 'Rings',
  description: 'Emanating rings at random locations',
  category: 'Layers',
  tags: ['rings', 'animation', 'pulse']
}

export default { meta, controls, apply }
