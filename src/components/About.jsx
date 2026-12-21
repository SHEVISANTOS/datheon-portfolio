import SectionTitle from './SectionTitle.jsx'
import skills from '../data/skills.js'
import './About.css'

function About() {
  return (
    <section id="about" className="about">
      <div className="about-inner">
        <SectionTitle title="About Me" subtitle="Who I am and what I work with" />

        {/* DRAFT: rewrite these two paragraphs in your own words */}
        <div className="about-text">
          <p>
            I studied Information and Communication Technology at Mbeya
            University of Science and Technology. Today I work as an
            Operational/Technical Platform Administrator at VOT Mwanza
            Limited, keeping systems
            running and helping people use them well.
          </p>
          <p>
            I enjoy building web applications that are simple to use and
            easy to maintain, and I am growing my full stack skills through
            the Datheon internship.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((group) => (
            <div key={group.category} className="skill-card">
              <h3>{group.category}</h3>
              <ul className="skill-tags">
                {group.items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
