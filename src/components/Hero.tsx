'use client'

import { useState, FormEvent, useEffect, useRef } from 'react'
import { auth, RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult } from '@/lib/firebase'

interface FormData {
  name: string
  email: string
  phone: string
  company: string
  businessType: string
  quantity: string
  message: string
}

type FormStep = 'form' | 'otp' | 'success'

export default function Hero() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    businessType: '',
    quantity: '',
    message: ''
  })
  const [step, setStep] = useState<FormStep>('form')
  const [otp, setOtp] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSendingOtp, setIsSendingOtp] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null)
  const [countdown, setCountdown] = useState(0)
  const recaptchaRef = useRef<HTMLDivElement>(null)
  const recaptchaVerifierRef = useRef<RecaptchaVerifier | null>(null)

  // Setup reCAPTCHA function
  const setupRecaptcha = () => {
    if (typeof window === 'undefined' || !recaptchaRef.current) return null
    
    // Clear existing verifier if any
    if (recaptchaVerifierRef.current) {
      try {
        recaptchaVerifierRef.current.clear()
      } catch (e) {
        // Ignore clear errors
      }
    }
    
    try {
      const verifier = new RecaptchaVerifier(auth, recaptchaRef.current, {
        size: 'invisible',
        callback: () => {
          console.log('reCAPTCHA verified')
        },
        'expired-callback': () => {
          setErrorMessage('reCAPTCHA expired. Please try again.')
        }
      })
      recaptchaVerifierRef.current = verifier
      return verifier
    } catch (error) {
      console.error('reCAPTCHA setup error:', error)
      return null
    }
  }

  // Countdown timer for resend OTP
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [countdown])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const formatPhoneNumber = (phone: string) => {
    // Remove all non-digits
    let cleaned = phone.replace(/\D/g, '')
    
    // Add country code if not present
    if (!cleaned.startsWith('91') && cleaned.length === 10) {
      cleaned = '91' + cleaned
    }
    
    return '+' + cleaned
  }

  const sendOtp = async () => {
    setErrorMessage('')
    
    // Validate required fields first
    if (!formData.name.trim()) {
      setErrorMessage('Please enter your name')
      return
    }
    if (!formData.phone.trim()) {
      setErrorMessage('Please enter your phone number')
      return
    }
    if (!formData.email.trim()) {
      setErrorMessage('Please enter your email')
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

    setIsSendingOtp(true)

    try {
      const formattedPhone = formatPhoneNumber(formData.phone)
      
      // Setup fresh reCAPTCHA verifier
      const verifier = setupRecaptcha()
      if (!verifier) {
        throw new Error('Failed to setup reCAPTCHA. Please refresh and try again.')
      }

      const result = await signInWithPhoneNumber(auth, formattedPhone, verifier)
      setConfirmationResult(result)
      setStep('otp')
      setCountdown(30) // 30 seconds countdown for resend
    } catch (error: any) {
      console.error('OTP send error:', error)
      if (error.code === 'auth/invalid-phone-number') {
        setErrorMessage('Invalid phone number. Please enter a valid 10-digit number.')
      } else if (error.code === 'auth/too-many-requests') {
        setErrorMessage('Too many requests. Please try again after some time.')
      } else if (error.code === 'auth/invalid-app-credential') {
        setErrorMessage('Configuration error. Please ensure localhost is added to Firebase authorized domains.')
      } else {
        setErrorMessage(error.message || 'Failed to send OTP. Please try again.')
      }
    } finally {
      setIsSendingOtp(false)
    }
  }

  const verifyOtp = async () => {
    if (!otp || otp.length !== 6) {
      setErrorMessage('Please enter a valid 6-digit OTP')
      return
    }

    setIsSubmitting(true)
    setErrorMessage('')

    try {
      if (!confirmationResult) {
        throw new Error('No confirmation result')
      }

      await confirmationResult.confirm(otp)
      
      // OTP verified, now submit the lead
      await submitLead()
      setStep('success')
    } catch (error: any) {
      console.error('OTP verification error:', error)
      if (error.code === 'auth/invalid-verification-code') {
        setErrorMessage('Invalid OTP. Please check and try again.')
      } else {
        setErrorMessage('Verification failed. Please try again.')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const submitLead = async () => {
    try {
      await fetch('/api/submit-lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...formData, verified: true }),
      })
    } catch (error) {
      console.error('Lead submission error:', error)
    }
  }

  const resendOtp = async () => {
    if (countdown > 0) return
    await sendOtp()
  }

  const resetForm = () => {
    setStep('form')
    setOtp('')
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      businessType: '',
      quantity: '',
      message: ''
    })
    setConfirmationResult(null)
    setErrorMessage('')
  }

  // Success State
  if (step === 'success') {
    return (
      <header className="hero-split" role="banner">
        <div className="hero-split-container">
          <div className="hero-content-left">
            <span className="hero-badge">Premium B2B Fragrance Supplier</span>
            <h1>
              Wholesale Perfume Oils
              <span>For Your Business</span>
            </h1>
            <p className="hero-subtitle">
              India&apos;s leading manufacturer of premium perfume oils & fragrance concentrates. 
              Get wholesale pricing, free samples, and custom formulations for your brand.
            </p>
            
            <ul className="hero-features">
              <li>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
                <span>500+ Fragrance Varieties</span>
              </li>
              <li>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
                <span>Minimum Order: Just 1 kg</span>
              </li>
              <li>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
                <span>Free Sample Kit for Businesses</span>
              </li>
            </ul>

            <div className="hero-trust">
              <div className="trust-item">
                <strong>1000+</strong>
                <span>B2B Clients</span>
              </div>
              <div className="trust-divider"></div>
              <div className="trust-item">
                <strong>38+</strong>
                <span>Years Experience</span>
              </div>
              <div className="trust-divider"></div>
              <div className="trust-item">
                <strong>50+</strong>
                <span>Countries</span>
              </div>
            </div>
          </div>

          <div className="hero-form-wrapper">
            <div className="hero-success">
              <div className="success-icon">✓</div>
              <h3>Phone Verified!</h3>
              <p>Your inquiry has been submitted successfully. Our team will contact you within 24 hours with pricing and sample information.</p>
              <button className="reset-btn" onClick={resetForm}>
                Submit Another Inquiry
              </button>
            </div>
          </div>
        </div>
        <div ref={recaptchaRef} id="recaptcha-container"></div>
      </header>
    )
  }

  // OTP Verification Step
  if (step === 'otp') {
    return (
      <header className="hero-split" role="banner">
        <div className="hero-split-container">
          <div className="hero-content-left">
            <span className="hero-badge">Premium B2B Fragrance Supplier</span>
            <h1>
              Wholesale Perfume Oils
              <span>For Your Business</span>
            </h1>
            <p className="hero-subtitle">
              India&apos;s leading manufacturer of premium perfume oils & fragrance concentrates. 
              Get wholesale pricing, free samples, and custom formulations for your brand.
            </p>
            
            <ul className="hero-features">
              <li>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
                <span>500+ Fragrance Varieties</span>
              </li>
              <li>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
                <span>Minimum Order: Just 1 kg</span>
              </li>
              <li>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
                <span>Free Sample Kit for Businesses</span>
              </li>
              <li>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
                <span>Worldwide Shipping</span>
              </li>
              <li>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
                <span>IFRA Compliant Formulations</span>
              </li>
            </ul>

            <div className="hero-trust">
              <div className="trust-item">
                <strong>1000+</strong>
                <span>B2B Clients</span>
              </div>
              <div className="trust-divider"></div>
              <div className="trust-item">
                <strong>38+</strong>
                <span>Years Experience</span>
              </div>
              <div className="trust-divider"></div>
              <div className="trust-item">
                <strong>50+</strong>
                <span>Countries</span>
              </div>
            </div>
          </div>

          <div className="hero-form-wrapper">
            <div className="hero-form">
              <div className="form-header">
                <h2>Verify Your Phone</h2>
                <p>Enter the 6-digit OTP sent to {formData.phone}</p>
              </div>

              {errorMessage && (
                <div className="error-message" role="alert">
                  {errorMessage}
                </div>
              )}

              <div className="otp-input-container">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter 6-digit OTP"
                  className="otp-input"
                  autoFocus
                />
              </div>

              <button 
                type="button" 
                className="hero-submit-btn"
                onClick={verifyOtp}
                disabled={isSubmitting || otp.length !== 6}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner"></span>
                    Verifying...
                  </>
                ) : (
                  'Verify & Submit'
                )}
              </button>

              <div className="otp-actions">
                <button 
                  type="button" 
                  className="back-btn"
                  onClick={() => setStep('form')}
                >
                  ← Edit Phone Number
                </button>
                <button 
                  type="button" 
                  className="resend-btn"
                  onClick={resendOtp}
                  disabled={countdown > 0 || isSendingOtp}
                >
                  {countdown > 0 ? `Resend in ${countdown}s` : 'Resend OTP'}
                </button>
              </div>
            </div>
          </div>
        </div>
        <div ref={recaptchaRef} id="recaptcha-container"></div>
      </header>
    )
  }

  // Main Form
  return (
    <header className="hero-split" role="banner">
      <div className="hero-split-container">
        <div className="hero-content-left">
          <span className="hero-badge">Premium B2B Fragrance Supplier</span>
          <h1>
            Wholesale Perfume Oils
            <span>For Your Business</span>
          </h1>
          <p className="hero-subtitle">
            India&apos;s leading manufacturer of premium perfume oils & fragrance concentrates. 
            Get wholesale pricing, free samples, and custom formulations for your brand.
          </p>
          
          <ul className="hero-features">
            <li>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 6L9 17l-5-5"/>
              </svg>
              <span>500+ Fragrance Varieties</span>
            </li>
            <li>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 6L9 17l-5-5"/>
              </svg>
              <span>Minimum Order: Just 1 kg</span>
            </li>
            <li>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 6L9 17l-5-5"/>
              </svg>
              <span>Free Sample Kit for Businesses</span>
            </li>
            <li>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 6L9 17l-5-5"/>
              </svg>
              <span>Worldwide Shipping</span>
            </li>
            <li>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 6L9 17l-5-5"/>
              </svg>
              <span>IFRA Compliant Formulations</span>
            </li>
          </ul>

          <div className="hero-trust">
            <div className="trust-item">
              <strong>1000+</strong>
              <span>B2B Clients</span>
            </div>
            <div className="trust-divider"></div>
            <div className="trust-item">
              <strong>38+</strong>
              <span>Years Experience</span>
            </div>
            <div className="trust-divider"></div>
            <div className="trust-item">
              <strong>50+</strong>
              <span>Countries</span>
            </div>
          </div>
        </div>

        <div className="hero-form-wrapper">
          <form className="hero-form" onSubmit={(e) => { e.preventDefault(); sendOtp(); }} noValidate>
            <div className="form-header">
              <h2>Get Free Samples & Pricing</h2>
              <p>Fill the form below and verify your phone number</p>
            </div>

            {errorMessage && (
              <div className="error-message" role="alert">
                {errorMessage}
              </div>
            )}

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="hero-name">Full Name *</label>
                <input
                  type="text"
                  id="hero-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="hero-phone">Phone Number *</label>
                <input
                  type="tel"
                  id="hero-phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  required
                />
              </div>

              <div className="form-group full-width">
                <label htmlFor="hero-email">Business Email *</label>
                <input
                  type="email"
                  id="hero-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  required
                />
              </div>

              <div className="form-group full-width">
                <label htmlFor="hero-company">Company Name *</label>
                <input
                  type="text"
                  id="hero-company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your Company Name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="hero-businessType">Business Type *</label>
                <select
                  id="hero-businessType"
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Type</option>
                  <option value="perfume-manufacturer">Perfume Manufacturer</option>
                  <option value="cosmetics-company">Cosmetics Company</option>
                  <option value="wholesaler">Wholesaler</option>
                  <option value="retailer">Retailer / Distributor</option>
                  <option value="private-label">Private Label Brand</option>
                  <option value="spa-hotel">Spa / Hospitality</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="hero-quantity">Monthly Quantity</label>
                <select
                  id="hero-quantity"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                >
                  <option value="">Select Quantity</option>
                  <option value="1-10">1 - 10 kg</option>
                  <option value="10-50">10 - 50 kg</option>
                  <option value="50-100">50 - 100 kg</option>
                  <option value="100-500">100 - 500 kg</option>
                  <option value="500+">500+ kg</option>
                </select>
              </div>

              <div className="form-group full-width">
                <label htmlFor="hero-message">Requirements (Optional)</label>
                <textarea
                  id="hero-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your fragrance requirements..."
                  rows={3}
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="hero-submit-btn"
              disabled={isSendingOtp}
            >
              {isSendingOtp ? (
                <>
                  <span className="spinner"></span>
                  Sending OTP...
                </>
              ) : (
                <>
                  Send OTP & Verify
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </>
              )}
            </button>

            <p className="form-privacy">
              🔒 We&apos;ll send an OTP to verify your phone number
            </p>
          </form>
        </div>
      </div>
      <div ref={recaptchaRef} id="recaptcha-container"></div>
    </header>
  )
}
