import Slider from '../components/Slider'

export default function Events() {
  const events = [
    { id: 1, name: 'Christmas Service', date: '2025-12-24', location: 'Main Sanctuary' },
    { id: 2, name: 'Youth Night', date: '2026-01-12', location: 'Community Hall' }
  ]
  return (
    <section>
      <Slider slides={[
        { id: 'e1', title: 'Upcoming Events', subtitle: 'Stay connected', bg: '#4b5563' },
        { id: 'e2', title: 'Community Gatherings', subtitle: 'See what’s happening', bg: '#374151' }
      ]} />
      <h2>Upcoming Events</h2>
      <ul>
        {events.map(e => (
          <li key={e.id}>
            <strong>{e.name}</strong> — {e.date} @ {e.location}
          </li>
        ))}
      </ul>
    </section>
  )
}
