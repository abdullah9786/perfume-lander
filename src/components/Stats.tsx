export default function Stats() {
  const stats = [
    { value: '500+', label: 'Fragrance Varieties' },
    { value: '50+', label: 'Countries Served' },
    { value: '1000+', label: 'B2B Clients' },
    { value: '38+', label: 'Years Experience' }
  ]

  return (
    <div className="stats">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

