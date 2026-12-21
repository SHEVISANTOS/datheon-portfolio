import { useState, useEffect } from 'react'
import ThemeToggle from './ThemeToggle.jsx'
import './Navbar.css'

// To add a section to the menu, add one line here.
// "id" must match the id of the <section> it links to.
const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
]

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  // Watch the sections and remember which one is in the middle of the screen
  useEffect(() => {
    function handleIntersect(entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }

    // The negative margins shrink the watched area to a thin line across
    // the middle of the screen, so only one section touches it at a time.
    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-50% 0px -50% 0px',
    })

    navLinks.forEach((link) => {
      const section = document.getElementById(link.id)
      if (section) {
        observer.observe(section)
      }
    })

    // Stop watching when the navbar is removed from the page
    return () => observer.disconnect()
  }, [])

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

        <div className="navbar-actions">
          <ul id="nav-links" className={linksClassName}>
            {navLinks.map((link) => {
              const isActive = link.id === activeSection

              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={isActive ? 'active' : ''}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <ThemeToggle />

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
        </div>
      </nav>
    </header>
  )
}

export default Navbar
