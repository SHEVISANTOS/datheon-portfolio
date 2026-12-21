import './Footer.css'

// Worked out once when the page loads, so the year updates by itself
const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer">
      <p>© {currentYear} Mbogo Kategile Zabron</p>
      <a href="#home" className="back-to-top">
        Back to top ↑
      </a>
    </footer>
  )
}

export default Footer
