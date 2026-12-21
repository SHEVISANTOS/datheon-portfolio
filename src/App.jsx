import Navbar from './components/Navbar.jsx'
import './App.css'

function App() {
  return (
    <>
      <Navbar />

      <main>
        <section id="home" className="section">
          <h2>Home</h2>
        </section>
        <section id="about" className="section">
          <h2>About</h2>
        </section>
        <section id="projects" className="section">
          <h2>Projects</h2>
        </section>
        <section id="experience" className="section">
          <h2>Experience</h2>
        </section>
        <section id="contact" className="section">
          <h2>Contact</h2>
        </section>
      </main>
    </>
  )
}

export default App
