import SectionTitle from './SectionTitle.jsx'
import skills from '../data/skills.js'
import './About.css'

function About() {
  return (
    <section id="about" className="about">
      <div className="about-inner">
        <SectionTitle title="About Me" subtitle="Who I am and what I work with" />

        <div className="about-text">
          <p>
            I studied Information and Communication Technology at Mbeya
            University of Science and Technology. Today I work as an
            Operational/Technical Platform Administrator at VOT Mwanza
            Limited, where I look after the company's websites, booking
            platforms and learning system, and set up every new tool the
            team starts using.
          </p>
          <p>
            Before that I worked in IT support and networking, first as an
            intern at Russeta Technologies and then as an ICT Officer at
            Geita Town Council, fixing computers, configuring networks and
            writing Python scripts to automate routine work. Now I am
            sharpening my frontend skills with React through the Datheon
            internship, so I can build the platforms as well as run them.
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
