import SectionTitle from './SectionTitle.jsx'
import ProjectCard from './ProjectCard.jsx'
import projects from '../data/projects.js'
import './Projects.css'

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="projects-inner">
        <SectionTitle title="Projects" subtitle="Platforms I have built and manage" />

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
