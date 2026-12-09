/** Iconos SVG equivalentes a los emojis del copy original. */

const attrs =
  'xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"'

function svg(paths) {
  return `<svg ${attrs}>${paths}</svg>`
}

export const ICONS = {
  check: svg(
    '<path d="M20 6 9 17l-5-5"/>',
  ),
  ticket: svg(
    '<path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1a2 2 0 0 0 0 4v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1a2 2 0 0 0 0-4Z"/><path d="M9 7v10"/>',
  ),
  party: svg(
    '<path d="M5.8 11.3 2 22l10.7-3.8"/><path d="M4 3h.01"/><path d="M22 8h.01"/><path d="M15 2h.01"/><path d="M22 20h.01"/><path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12L18.5 8 17 9.5l-2.13-.75a2.9 2.9 0 0 0-3.12 1.96L10.5 15l1.5 1.5 4.13-.38a2.9 2.9 0 0 0 2.47-2.47L19 9.5l1.5-1.5.75-4.13A2.9 2.9 0 0 0 22 2Z"/>',
  ),
  money: svg(
    '<path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  ),
  tree: svg(
    '<path d="m12 3 4 6h-3l3 5h-3l3 5H5l3-5H5l3-5H5l4-6Z"/><path d="M12 19v2"/>',
  ),
  chocolate: svg(
    '<rect x="3" y="6" width="18" height="12" rx="1"/><path d="M3 12h18"/><path d="M9 6v12"/><path d="M15 6v12"/>',
  ),
  sparkles: svg(
    '<path d="M12 3v3"/><path d="M12 18v3"/><path d="M3 12h3"/><path d="M18 12h3"/><path d="m5.6 5.6 2.1 2.1"/><path d="m16.3 16.3 2.1 2.1"/><path d="m16.3 5.6-2.1 2.1"/><path d="m5.6 16.3 2.1-2.1"/><circle cx="12" cy="12" r="2.5"/>',
  ),
  dumpling: svg(
    '<path d="M4 13c0-4.4 3.6-8 8-8s8 3.6 8 8c0 3-2 5.5-5 6.5-.7.2-1.5-.3-1.5-1v-1.2c0-.7-.4-1.3-1-1.6-.5-.2-1.1 0-1.4.4L10 17c-.4.6-1.2.8-1.9.5C5.8 16.5 4 15 4 13Z"/><path d="M8.5 11.5c.8-.8 1.7-1.2 3.5-1.2s2.7.4 3.5 1.2"/>',
  ),
  meat: svg(
    '<path d="M13.5 5.5c2.5-1.5 5.5-.5 6.5 2 1 2.5-.5 5-3 6.5"/><path d="M8 14c-2.5 1.5-3.5 4-2.5 6"/><path d="M5.5 10.5c-1.8 1.2-2.5 3.5-1.5 5.5"/><path d="M10 4.5c3 0 7 2.5 8.5 6.5-1.5 2.5-4.5 4.5-8 5.5C7 15.5 4.5 12.5 5 9c.4-2.5 2.5-4.5 5-4.5Z"/>',
  ),
  wine: svg(
    '<path d="M8 4h8l-1.5 7a4.5 4.5 0 0 1-5 0L8 4Z"/><path d="M12 11v7"/><path d="M8 21h8"/><path d="M8 4h8"/>',
  ),
  factory: svg(
    '<path d="M2 20h20"/><path d="M5 20V9l5 3V9l5 3V6h4v14"/><path d="M9 20v-3"/><path d="M15 20v-3"/>',
  ),
  building: svg(
    '<path d="M6 22V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v18"/><path d="M2 22h20"/><path d="M10 8h.01"/><path d="M14 8h.01"/><path d="M10 12h.01"/><path d="M14 12h.01"/><path d="M10 16h.01"/><path d="M14 16h.01"/>',
  ),
  cheese: svg(
    '<path d="M3 12c0-4 6-8 12-8 2 0 3 .5 4 1.5L21 12H3Z"/><path d="M3 12v6a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6"/><circle cx="9" cy="15" r="1"/><circle cx="14" cy="16.5" r="1"/>',
  ),
  star: svg(
    '<path d="m12 3 2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.9 7.2 18l.9-5.4L4.2 8.7l5.4-.8L12 3Z"/>',
  ),
  laptop: svg(
    '<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M2 20h20"/><path d="M8 20v-2h8v2"/>',
  ),
  cookie: svg(
    '<circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="14" cy="8.5" r="1" fill="currentColor" stroke="none"/><circle cx="11" cy="14.5" r="1" fill="currentColor" stroke="none"/><circle cx="15.5" cy="13.5" r="1" fill="currentColor" stroke="none"/>',
  ),
  robot: svg(
    '<rect x="5" y="9" width="14" height="10" rx="2"/><path d="M12 5v4"/><circle cx="9" cy="13" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="13" r="1" fill="currentColor" stroke="none"/><path d="M9 17h6"/><path d="M3 13h2"/><path d="M19 13h2"/>',
  ),
  grapes: svg(
    '<circle cx="10" cy="12" r="2.2"/><circle cx="14" cy="12" r="2.2"/><circle cx="12" cy="15.5" r="2.2"/><circle cx="8.5" cy="15.5" r="2.2"/><circle cx="15.5" cy="15.5" r="2.2"/><circle cx="12" cy="9" r="2.2"/><path d="M12 6.8V4"/><path d="M12 4c1.5 0 2.5 1 2.5 2"/>',
  ),
  apple: svg(
    '<path d="M12 6c0-2 1.5-3.5 3.5-3.5"/><path d="M12 21c-4 0-7-3.2-7-7.2C5 9.5 8 7 12 7s7 2.5 7 6.8c0 4-3 7.2-7 7.2Z"/>',
  ),
  globe: svg(
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/>',
  ),
  plane: svg(
    '<path d="M17.8 19.2 16 11l3.5-3.5C20.5 6.5 20 5 18.5 5 17.7 5 17 5.3 16.5 5.9L13 9.4 4.8 7.6c-.6-.1-1.1.3-1.1.9 0 .3.1.5.4.7l6.1 3.3-2.1 2.1-2.6-.7c-.3-.1-.6 0-.8.2l-.5.5c-.3.3-.2.7.1.9l3.3 1.7 1.7 3.3c.2.3.6.4.9.1l.5-.5c.2-.2.3-.5.2-.8l-.7-2.6 2.1-2.1 3.3 6.1c.2.3.4.4.7.4.6 0 1-.5.9-1.1Z"/>',
  ),
  store: svg(
    '<path d="M3 9 5.5 4h13L21 9"/><path d="M3 9v11h18V9"/><path d="M3 9h18"/><path d="M10 20v-6h4v6"/>',
  ),
  chart: svg(
    '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20V8"/>',
  ),
  scooter: svg(
    '<circle cx="7" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M7 18h7l2-7h3"/><path d="M5 11h5l1.5 4"/><path d="M14 11V8h3"/>',
  ),
  graduation: svg(
    '<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c0 1 3 3 6 3s6-2 6-3v-5"/><path d="M22 10v6"/>',
  ),
  map: svg(
    '<path d="M9 18 3 15V5l6 3 6-3 6 3v10l-6-3-6 3Z"/><path d="M9 8v10"/><path d="M15 5v10"/>',
  ),
  wrench: svg(
    '<path d="M14.7 6.3a4.5 4.5 0 0 0-6.2 6.2L3 18l3 3 5.5-5.5a4.5 4.5 0 0 0 6.2-6.2l-2.4 2.4-2.6-2.6 2.4-2.4Z"/>',
  ),
  chartUp: svg(
    '<path d="M3 3v18h18"/><path d="m7 14 4-4 4 3 5-6"/><path d="M17 7h3v3"/>',
  ),
  rocket: svg(
    '<path d="M5 15c-1.5 1.5-2 4.5-2 4.5s3-.5 4.5-2l7.8-7.8a4 4 0 0 0-5.7-5.7L5 15Z"/><path d="M12.5 6.5 17.5 11.5"/><path d="m9 18-1 3"/><path d="m6 15-3 1"/>',
  ),
  handshake: svg(
    '<path d="m12 15 2 2a2.5 2.5 0 0 0 3.5-3.5L14 10"/><path d="M9.5 12.5 7 15a2.5 2.5 0 0 0 3.5 3.5l2-2"/><path d="M14 10 18.5 5.5a2.5 2.5 0 0 1 3.5 3.5L18 13"/><path d="m7 15-2.5 2.5a2.5 2.5 0 0 1-3.5-3.5L5.5 9.5"/><path d="M8 8.5 12 4.5a2.5 2.5 0 0 1 3.5 3.5L12 11.5"/>',
  ),
  flagEs: svg(
    '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 10h18"/><path d="M3 14h18" stroke-width="3"/>',
  ),
  flagPt: svg(
    '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M9 5v14"/><circle cx="9" cy="12" r="2"/>',
  ),
  flagFr: svg(
    '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M9 5v14"/><path d="M15 5v14"/>',
  ),
  flagUs: svg(
    '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 8h18"/><path d="M3 11h18"/><path d="M3 14h18"/><path d="M3 17h18"/><path d="M3 5h8v6H3Z" fill="currentColor" fill-opacity=".2"/>',
  ),
  flagCa: svg(
    '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M9 5v14"/><path d="M15 5v14"/><path d="M12 9l.8 1.5H14l-1.2 1 .5 1.5L12 12.2 10.7 13l.5-1.5-1.2-1h1.2L12 9Z" fill="currentColor" stroke="none"/>',
  ),
}

export function iconHtml(name) {
  const svgMarkup = ICONS[name]
  if (!svgMarkup) return ''
  return `<span class="dept-icon" data-icon="${name}">${svgMarkup}</span>`
}
