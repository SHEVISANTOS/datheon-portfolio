import { useState } from 'react'
import './Navbar.css'

// To add a section to the menu, add one line here.
const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen)
  }

  function closeMenu() {
    setIsMenuOpen(false)
  }

  let linksClassName = 'nav-links'
  if (isMenuOpen) {
    linksClassName = 'nav-links open'
  }

  return (
    <header className="navbar">
      <nav className="navbar-inner" aria-label="Main navigation">
        <a href="#home" className="navbar-logo" onClick={closeMenu}>
          Mbogo<span className="logo-dot">.</span>
        </a>

        <button
          type="button"
          className="menu-button"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls="nav-links"
          onClick={toggleMenu}
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>

        <ul id="nav-links" className={linksClassName}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
