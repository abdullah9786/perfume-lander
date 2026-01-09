export default function About() {
  const features = [
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
        </svg>
      ),
      title: 'Premium Quality',
      description: 'Sourced from the finest ingredients across the globe — from Grasse to Kannauj, ensuring unparalleled quality in every drop.'
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10"/>
          <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
        </svg>
      ),
      title: 'Global Shipping',
      description: 'Swift and secure delivery to over 50 countries. Temperature-controlled logistics ensuring your oils arrive in perfect condition.'
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
        </svg>
      ),
      title: 'Custom Formulations',
      description: 'Our master perfumers craft bespoke blends tailored to your brand identity. Private labeling solutions for your unique vision.'
    }
  ]

  return (
    <div className="about">
      <div className="container">
        <header className="section-header">
          <span className="section-tag">Who We Are</span>
          <h2 id="about-heading" className="section-title">Crafting Fragrances Since 1985</h2>
          <p className="section-subtitle">
            Three generations of expertise in perfume oil manufacturing, 
            serving prestigious brands across the globe.
          </p>
        </header>

        <div className="about-grid">
          {features.map((feature, index) => (
            <article key={index} className="about-card">
              <div className="about-icon" aria-hidden="true">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

