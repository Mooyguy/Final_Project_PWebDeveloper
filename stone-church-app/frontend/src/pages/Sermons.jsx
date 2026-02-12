import Slider from '../components/Slider'

export default function Sermons() {
  const sermons = [
    { id: 1, title: 'Faith that Moves Mountains', speaker: 'Pastor Jane', date: '2025-11-10' },
    { id: 2, title: 'Living Stones', speaker: 'Pastor John', date: '2025-11-17' }
  ]
  return (
    <section>
      <Slider slides={[
        { id: 's1', title: 'Latest Sermons', subtitle: 'Listen and be encouraged', bg: '#374151' },
        { id: 's2', title: 'Series: Living Stones', subtitle: 'Foundations in Christ', bg: '#4b5563' }
      ]} />
      <h2>Sermons</h2>
      <ul>
        {sermons.map(s => (
          <li key={s.id}>
            <strong>{s.title}</strong> — {s.speaker} ({s.date})
          </li>
        ))}
      </ul>
    </section>
  )
}
