# QA Checklist

Manual verification steps to validate the Globe-GL Dashboard across environments.

## Browsers
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- iOS Safari (latest)
- Android Chrome (latest)

## Functional
- Sidebar search debounced and keyboard navigation (ArrowUp/Down/Home/End/Enter/Escape)
- URL deep links:
  - Select example and tweak controls
  - Refresh page: state restored from ?ex and ?cfg
  - Copy/share URL opens with the same state
- Examples render without errors:
  - Arcs, Points, Polygons, Labels, Paths, Hexbin, Heatmap, Custom Objects, Rings, HTML Markers, Graticules, Atmosphere
- Controls:
  - All sliders, color pickers, checkboxes reflect state and update rendering
  - Auto rotate toggles in all examples
- Performance:
  - No dropped frames on interactions on desktop
  - Dataset regeneration only when relevant inputs change (memoized)
- Resilience:
  - Hide/show tab toggles autorotate
  - WebGL context loss/restore does not crash; scene re-applies configuration
- Offline:
  - With network disabled, Polygons and Labels examples fallback to offline datasets
  - App shell loads via service worker

## CORS
- External dataset requests resolve without CORS issues
- Service worker fallback mapping operates when network fetch fails
