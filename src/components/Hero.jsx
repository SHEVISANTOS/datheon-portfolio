import profilePhoto from '../assets/shevi_santos.jpeg'
import './Hero.css'

// Change your details here; the layout below does not need to change.
const profile = {
  name: 'Mbogo Kategile Zabron',
  title: 'Operational/Technical Platform Administrator',
  bio: 'I am a BScICT graduate from Mbeya University of Science and Technology, focused on secure, scalable and innovative technology solutions. My work covers software development, cybersecurity, network design, database administration and enterprise systems. I value clean, maintainable code, secure systems and responsive user experiences.',
  // %20 is how a space is written in a web address
  cvLink: '/MBOGO%20KATEGILE%20ZABRON%20CV.pdf',
  cvFileName: 'Mbogo-Kategile-Zabron-CV.pdf',
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-inner">
        <img
          src={profilePhoto}
          alt={`Photo of ${profile.name}`}
          className="hero-photo"
        />

        <div className="hero-text">
          <p className="hero-greeting">Hello, I'm</p>
          <h1 className="hero-name">{profile.name}</h1>
          <p className="hero-title">{profile.title}</p>
          <p className="hero-bio">{profile.bio}</p>

          <div className="hero-buttons">
            <a href="#projects" className="button button-primary">
              View Projects
            </a>
            <a
              href={profile.cvLink}
              download={profile.cvFileName}
              className="button button-outline"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
