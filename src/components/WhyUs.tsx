export default function WhyUs() {
  const benefits = [
    'Minimum order quantity starting from just 1 kg',
    'Competitive wholesale pricing with volume discounts',
    'Free samples for qualified B2B buyers',
    'Certificate of Analysis (COA) for every batch',
    'IFRA compliant formulations',
    'Dedicated account manager for key clients',
    'Flexible payment terms for established partners',
    'Express shipping options available worldwide'
  ]

  return (
    <div className="why-us">
      <div className="container">
        <div className="why-us-content">
          <div className="why-us-text">
            <span className="section-tag">Why Choose Us</span>
            <h2 id="why-us-heading">Your Trusted Partner in Premium Fragrances</h2>
            <p>
              For nearly four decades, we&apos;ve been the preferred choice for perfume houses, 
              cosmetic manufacturers, and retailers seeking exceptional fragrance oils. 
              Our commitment to quality, consistency, and service excellence sets us apart.
            </p>
            
            <ul className="benefits-list">
              {benefits.map((benefit, index) => (
                <li key={index}>
                  <span className="benefit-check" aria-hidden="true">✓</span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="why-us-image" aria-hidden="true">
            <div className="bottle-visual">🧴</div>
          </div>
        </div>
      </div>
    </div>
  )
}

