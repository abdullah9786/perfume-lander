'use client'

import { useState, useEffect } from 'react'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`} role="navigation" aria-label="Main navigation">
      <div className="nav-container">
        <a href="#" className="logo" aria-label="Luxe Essence Home">
          Luxe <span>Essence</span>
        </a>
        
        <ul className="nav-links" role="menubar">
          <li role="none"><a href="#about" role="menuitem">About</a></li>
          <li role="none"><a href="#products" role="menuitem">Products</a></li>
          <li role="none"><a href="#why-us" role="menuitem">Why Us</a></li>
          <li role="none"><a href="#contact" role="menuitem">Contact</a></li>
        </ul>

        <button 
          className="mobile-menu-btn" 
          aria-label="Toggle mobile menu"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  )
}

