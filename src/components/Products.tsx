export default function Products() {
  const products = [
    {
      icon: '🏺',
      title: 'Oud Collection',
      description: 'Premium Arabian oud oils including Cambodian, Indian, and synthetic alternatives for luxury perfumery.'
    },
    {
      icon: '🌹',
      title: 'Floral Essences',
      description: 'Exquisite rose, jasmine, tuberose, and exotic floral concentrates from heritage distilleries.'
    },
    {
      icon: '✨',
      title: 'Oriental Blends',
      description: 'Complex compositions featuring amber, musk, sandalwood, and precious resins.'
    },
    {
      icon: '🍋',
      title: 'Fresh & Citrus',
      description: 'Vibrant bergamot, lemon, and aquatic notes perfect for modern fragrances.'
    },
    {
      icon: '🌿',
      title: 'Green & Herbal',
      description: 'Natural vetiver, patchouli, and aromatic herbs for earthy compositions.'
    },
    {
      icon: '🍦',
      title: 'Gourmand Notes',
      description: 'Vanilla, tonka bean, and sweet accords for indulgent fragrance creations.'
    },
    {
      icon: '🔬',
      title: 'Synthetic Molecules',
      description: 'High-quality aroma chemicals including ISO E Super, Ambroxan, and exclusive molecules.'
    },
    {
      icon: '🎨',
      title: 'Custom Blends',
      description: 'Bespoke fragrance creation services tailored to your brand specifications.'
    }
  ]

  return (
    <div className="products">
      <div className="container">
        <header className="section-header">
          <span className="section-tag">Our Collection</span>
          <h2 id="products-heading" className="section-title">Explore Our Fragrance Portfolio</h2>
          <p className="section-subtitle">
            Over 500+ premium fragrance oils and concentrates, ready for your next creation.
          </p>
        </header>

        <div className="products-grid">
          {products.map((product, index) => (
            <article key={index} className="product-card">
              <div className="product-icon" aria-hidden="true">{product.icon}</div>
              <h3>{product.title}</h3>
              <p>{product.description}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

