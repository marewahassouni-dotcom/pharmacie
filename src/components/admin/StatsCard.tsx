interface StatsCardProps {
  title: string
  value: number | string
  icon: string
  color?: string
}

export default function StatsCard({ title, value, icon, color = '#2563eb' }: StatsCardProps) {
  return (
    <div style={{
      background: 'white',
      padding: '1.5rem',
      borderRadius: '10px',
      boxShadow: '0 2px 8px #0000000a',
      display: 'flex',
      alignItems: 'center',
      gap: '1rem'
    }}>
      <div style={{
        width: '50px',
        height: '50px',
        borderRadius: '8px',
        background: `${color}15`,
        color: color,
        display: 'grid',
        placeItems: 'center',
        fontSize: '1.4rem'
      }}>{icon}</div>

      <div>
        <p style={{ margin: 0, color: '#6b7280', fontSize: '0.9rem' }}>{title}</p>
        <h3 style={{ margin: '0.2rem 0 0 0', fontSize: '1.5rem' }}>{value}</h3>
      </div>
    </div>
  )
}