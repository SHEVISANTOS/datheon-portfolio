import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import './App.css'

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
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
