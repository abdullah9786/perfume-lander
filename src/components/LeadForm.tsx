'use client'

import { useState, FormEvent } from 'react'

interface FormData {
  name: string
  email: string
  phone: string
  company: string
  businessType: string
  quantity: string
  message: string
}

export default function LeadForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    businessType: '',
    quantity: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setErrorMessage('')

    // Simple required field validation
    if (!formData.name.trim()) {
      setErrorMessage('Please enter your name')
      return
    }
    if (!formData.email.trim()) {
      setErrorMessage('Please enter your email')
      return
    }
    if (!formData.phone.trim()) {
      setErrorMessage('Please enter your phone number')
      return
    }
    if (!formData.company.trim()) {
      setErrorMessage('Please enter your company name')
      return
    }
    if (!formData.businessType) {
      setErrorMessage('Please select your business type')
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch('/api/submit-lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          businessType: '',
          quantity: '',
          message: ''
        })
      } else {
        setSubmitStatus('error')
        setErrorMessage('Something went wrong. Please try again.')
      }
    } catch (error) {
      setSubmitStatus('error')
      setErrorMessage('Network error. Please check your connection and try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const leadFeatures = [
    'Free sample kit for qualified businesses',
    'Personalized product recommendations',
    'Competitive wholesale pricing',
    'Dedicated account representative',
    'Fast response within 24 hours'
  ]

  if (submitStatus === 'success') {
    return (
      <div className="lead-section">
        <div className="container">
          <div className="lead-container">
            <div className="lead-text">
              <span className="section-tag">Get Started</span>
              <h2 id="contact-heading">Partner With Us Today</h2>
              <p>
                Join over 1,000 businesses worldwide who trust Luxe Essence 
                for their fragrance needs. Fill out the form and our team 
                will reach out within 24 hours.
              </p>
              <ul className="lead-features">
                {leadFeatures.map((feature, index) => (
                  <li key={index}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 6L9 17l-5-5"/>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lead-form-wrapper">
              <div className="success-message">
                <h4>Thank You!</h4>
                <p>Your inquiry has been submitted successfully. Our team will contact you within 24 hours.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="lead-section">
      <div className="container">
        <div className="lead-container">
          <div className="lead-text">
            <span className="section-tag">Get Started</span>
            <h2 id="contact-heading">Partner With Us Today</h2>
            <p>
              Join over 1,000 businesses worldwide who trust Luxe Essence 
              for their fragrance needs. Fill out the form and our team 
              will reach out within 24 hours.
            </p>
            <ul className="lead-features">
              {leadFeatures.map((feature, index) => (
                <li key={index}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 6L9 17l-5-5"/>
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="lead-form-wrapper">
            <form className="lead-form" onSubmit={handleSubmit} noValidate>
              <h3>Request Information</h3>
              <p>Fill in your details and we&apos;ll get back to you shortly.</p>

              {submitStatus === 'error' && (
                <div className="error-message" role="alert">
                  {errorMessage}
                </div>
              )}

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Smith"
                    required
                    aria-required="true"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Business Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@company.com"
                    required
                    aria-required="true"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    required
                    aria-required="true"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="company">Company Name *</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your Company Ltd."
                    required
                    aria-required="true"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="businessType">Business Type *</label>
                  <select
                    id="businessType"
                    name="businessType"
                    value={formData.businessType}
                    onChange={handleChange}
                    required
                    aria-required="true"
                  >
                    <option value="">Select your business type</option>
                    <option value="perfume-manufacturer">Perfume Manufacturer</option>
                    <option value="cosmetics-company">Cosmetics Company</option>
                    <option value="wholesaler">Wholesaler</option>
                    <option value="retailer">Retailer / Distributor</option>
                    <option value="private-label">Private Label Brand</option>
                    <option value="spa-hotel">Spa / Hotel / Hospitality</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="quantity">Monthly Quantity (kg)</label>
                  <select
                    id="quantity"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                  >
                    <option value="">Select expected quantity</option>
                    <option value="1-10">1 - 10 kg</option>
                    <option value="10-50">10 - 50 kg</option>
                    <option value="50-100">50 - 100 kg</option>
                    <option value="100-500">100 - 500 kg</option>
                    <option value="500+">500+ kg</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your requirements, specific fragrances you're interested in, or any questions..."
                  rows={4}
                />
              </div>

              <button 
                type="submit" 
                className="submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Inquiry'}
              </button>

              <p className="form-note">
                By submitting this form, you agree to our privacy policy. 
                We respect your data and will never share it with third parties.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

