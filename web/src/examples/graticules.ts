import { applyCommonControls } from '../lib/featureAdapters'

type ControlDef =
  | ({ type: 'checkbox'; default: boolean })
  | ({ type: 'color'; default: string })

const controls: Record<string, ControlDef> = {
  show: { type: 'checkbox', default: true },
  color: { type: 'color', default: '#334455' },
  autoRotate: { type: 'checkbox', default: true }
}

function apply(globe: any, values: Record<string, any>) {
  globe
    .showGraticules(!!(values.show ?? true))
    .graticulesColor(values.color ?? '#334455')

  applyCommonControls(globe, values)
}

const meta = {
  id: 'graticules',
  title: 'Graticules',
  description: 'Latitude/longitude grid overlay',
  category: 'Rendering',
  tags: ['grid', 'overlay']
}

export default { meta, controls, apply }
