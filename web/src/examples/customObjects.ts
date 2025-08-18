import * as THREE from 'three'
import { applyCommonControls } from '../lib/featureAdapters'

type ControlDef =
  | ({ type: 'range'; min?: number; max?: number; step?: number; default: number })
  | ({ type: 'checkbox'; default: boolean })
  | ({ type: 'color'; default: string })

const controls: Record<string, ControlDef> = {
  numObjects: { type: 'range', min: 5, max: 2000, step: 5, default: 150 },
  size: { type: 'range', min: 0.3, max: 3, step: 0.1, default: 1.0 },
  color: { type: 'color', default: '#ffc400' },
  autoRotate: { type: 'checkbox', default: true }
}

type Obj = { lat: number; lng: number }

function randRange(min: number, max: number) { return Math.random() * (max - min) + min }
function randLat() { return randRange(-75, 75) }
function randLng() { return randRange(-180, 180) }

function gen(n: number): Obj[] {
  const arr: Obj[] = []
  for (let i = 0; i < n; i++) arr.push({ lat: randLat(), lng: randLng() })
  return arr
}

function apply(globe: any, values: Record<string, any>) {
  const n = Math.max(1, Math.min(5000, Math.floor(values.numObjects ?? 150)))
  const data = gen(n)
  const size = values.size ?? 1
  const color = new THREE.Color(values.color ?? '#ffc400')

  globe
    .customLayerData(data)
    .customThreeObject((d: Obj) => {
      const geom = new THREE.SphereGeometry(size * 0.01, 8, 8)
      const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95 })
      const mesh = new THREE.Mesh(geom, mat)
      mesh.frustumCulled = false
      return mesh
    })
    .customThreeObjectLat('lat')
    .customThreeObjectLng('lng')
    .customThreeObjectAltitude(() => 0.01)
    .customThreeObjectUpdate((obj: THREE.Object3D) => {
      obj.lookAt(0, 0, 0)
    })

  applyCommonControls(globe, values)
}

const meta = {
  id: 'customObjects',
  title: 'Custom Objects',
  description: 'Three.js meshes anchored by lat/lng',
  category: 'Layers',
  tags: ['three', 'custom', 'objects']
}

export default { meta, controls, apply }
