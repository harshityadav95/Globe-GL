export type CatalogItem = {
  id: string
  title: string
  description: string
  category: string
  tags?: string[]
}

const catalog: CatalogItem[] = [
  { id: 'arcs', title: 'Arcs', description: 'Great-circle arcs layer with dash animation', category: 'Layers', tags: ['arcs', 'dash'] },
  { id: 'points', title: 'Points', description: 'Scatter points layer with size and color', category: 'Layers', tags: ['points', 'scatter'] },
  { id: 'polygons', title: 'Polygons', description: 'Extruded country polygons from GeoJSON', category: 'Layers', tags: ['polygons', 'geojson'] },
  { id: 'labels', title: 'Labels', description: 'City name labels sized by population', category: 'Layers', tags: ['labels', 'cities', 'text'] },
  { id: 'paths', title: 'Paths', description: 'Animated multi-point paths with dash', category: 'Layers', tags: ['paths', 'animation'] },
  { id: 'hexbin', title: 'Hexbin', description: 'Aggregated hex bins from random weighted points', category: 'Layers', tags: ['hexbin', 'aggregation'] },
  { id: 'heatmap', title: 'Heatmap', description: 'Kernel density heatmap from weighted points', category: 'Layers', tags: ['heatmap', 'density'] },
  { id: 'customObjects', title: 'Custom Objects', description: 'Three.js meshes anchored by lat/lng', category: 'Layers', tags: ['three', 'custom'] },
  { id: 'rings', title: 'Rings', description: 'Emanating rings at random locations', category: 'Layers', tags: ['rings', 'pulse'] },
  { id: 'htmlMarkers', title: 'HTML Markers', description: 'HTML elements anchored by lat/lng', category: 'Layers', tags: ['html', 'overlay'] },
  { id: 'graticules', title: 'Graticules', description: 'Latitude/longitude grid overlay', category: 'Rendering', tags: ['grid', 'overlay'] },
  { id: 'atmosphere', title: 'Atmosphere', description: 'Customize atmosphere color and thickness', category: 'Rendering', tags: ['atmosphere', 'rendering'] }
]

export default catalog
