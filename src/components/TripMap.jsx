import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Stops come from the itinerary shown on this page. Coordinates are the real
// places; the plan itself is demo data, so the map is a stop map, not routing.
const STOPS = [
  { id: 'giza', name: 'Cairo & Giza', days: 'Days 1-2', note: 'Pyramids & Grand Museum', lat: 29.9792, lng: 31.1342, tone: '#13293D' },
  { id: 'gem', name: 'Al-Darb Al-Ahmar', days: 'Day 2', note: 'Hidden gem walk', lat: 30.0405, lng: 31.2575, tone: '#C89B54' },
  { id: 'luxor', name: 'Luxor', days: 'Days 3-4', note: 'Karnak & Valley of the Kings', lat: 25.6872, lng: 32.6396, tone: '#1F6777' },
]

const pinIcon = (tone) =>
  L.divIcon({
    className: '',
    html:
      '<span style="display:block;width:18px;height:18px;border-radius:9999px;border:3px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.45);background:' +
      tone +
      '"></span>',
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  })

export default function TripMap() {
  const holder = useRef(null)
  const mapRef = useRef(null)
  const [selected, setSelected] = useState(STOPS[0].id)

  useEffect(() => {
    if (!holder.current || mapRef.current) return
    const map = L.map(holder.current, { scrollWheelZoom: true, zoomControl: true }).setView([27.8, 31.9], 6)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map)

    const markers = STOPS.map((stop) => {
      const marker = L.marker([stop.lat, stop.lng], { icon: pinIcon(stop.tone), title: stop.name })
        .addTo(map)
        .bindPopup('<strong>' + stop.name + '</strong><br/>' + stop.days + ' - ' + stop.note)
      marker.on('click', () => setSelected(stop.id))
      return marker
    })

    map.fitBounds(L.latLngBounds(STOPS.map((s) => [s.lat, s.lng])), { padding: [28, 28] })
    mapRef.current = map
    const invalidate = () => map.invalidateSize()
    const timer = setTimeout(invalidate, 250)

    return () => {
      clearTimeout(timer)
      markers.forEach((m) => m.remove())
      map.remove()
      mapRef.current = null
    }
  }, [])

  const active = STOPS.find((s) => s.id === selected) || STOPS[0]

  const focus = (stop) => {
    setSelected(stop.id)
    if (mapRef.current) mapRef.current.flyTo([stop.lat, stop.lng], 11, { duration: 0.6 })
  }

  return (
    <section className="card flex flex-col gap-4 p-6">
      <div className="flex items-center justify-between">
        <h2 className="font-headline text-lg font-bold text-ink">Interactive Trip Map</h2>
        <span className="text-xs font-semibold text-teal">{STOPS.length} Pins</span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {STOPS.map((stop) => (
          <button
            key={stop.id}
            type="button"
            onClick={() => focus(stop)}
            className={
              'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold shadow-sm ' +
              (selected === stop.id ? 'text-white' : 'bg-surface-low text-ink hover:bg-muted')
            }
            style={selected === stop.id ? { background: stop.tone } : undefined}
          >
            <span className="msym text-[15px]">{stop.id === 'gem' ? 'auto_awesome' : 'location_on'}</span>
            {stop.name}
          </button>
        ))}
      </div>

      <div ref={holder} className="h-56 w-full overflow-hidden rounded-lg border border-outline" aria-label="Trip map" />

      <div className="rounded border border-outline bg-card p-2.5 text-xs text-ink">
        <span className="font-semibold">Selected:</span> {active.name} ({active.days}) - {active.note}
      </div>
      <p className="text-[11px] leading-relaxed text-ink-muted">
        Demo itinerary stops only. Pinch or scroll to zoom, drag to pan, tap a pin for details. Not live routing or GPS.
      </p>
    </section>
  )
}
