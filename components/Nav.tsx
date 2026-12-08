'use client'

import { useState } from 'react'

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <nav className="nav">
        <a href="/" className="nav-brand" onClick={() => setOpen(false)}>
          <svg width="44" height="24" viewBox="0 0 120 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polyline
              points="0,52 28,12 44,34 60,6 76,34 92,20 120,52"
              stroke="#1a6b5a"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              d="M0,60 Q30,55 60,60 Q90,65 120,60"
              stroke="#1a6b5a"
              strokeWidth="1.4"
              strokeLinecap="round"
              fill="none"
              opacity="0.35"
            />
          </svg>
          <div className="nav-wordmark">
            <span className="nav-logo-name">Wind River Advisory</span>
          </div>
        </a>

        <ul className="nav-links">
          <li><a href="/#how">Our approach</a></li>
          <li><a href="/work">Client stories</a></li>
          <li><a href="/amazon-reporting">For Amazon sellers</a></li>
          <li><a href="/#about">About</a></li>
        </ul>

        <a href="/#contact-form" className="nav-cta nav-cta-desktop">Book a discovery call</a>

        <button
          className={`nav-hamburger${open ? ' nav-hamburger--open' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="mobile-menu">
          <a href="/#how" onClick={() => setOpen(false)}>Our approach</a>
          <a href="/work" onClick={() => setOpen(false)}>Client stories</a>
          <a href="/amazon-reporting" onClick={() => setOpen(false)}>For Amazon sellers</a>
          <a href="/#about" onClick={() => setOpen(false)}>About</a>
          <a href="/#contact-form" className="mobile-menu-cta" onClick={() => setOpen(false)}>Book a discovery call</a>
        </div>
      )}
    </>
  )
}
