export async function loadExample(id: string) {
  switch (id) {
    case 'arcs': return (await import('../examples/arcs')).default
    case 'points': return (await import('../examples/points')).default
    case 'polygons': return (await import('../examples/polygons')).default
    case 'labels': return (await import('../examples/labels')).default
    case 'paths': return (await import('../examples/paths')).default
    case 'hexbin': return (await import('../examples/hexbin')).default
    case 'heatmap': return (await import('../examples/heatmap')).default
    case 'customObjects': return (await import('../examples/customObjects')).default
    case 'rings': return (await import('../examples/rings')).default
    case 'htmlMarkers': return (await import('../examples/htmlMarkers')).default
    case 'graticules': return (await import('../examples/graticules')).default
    case 'atmosphere': return (await import('../examples/atmosphere')).default
    default: throw new Error('Unknown example id: ' + id)
  }
}
