import { useState } from 'react'
import SectionTitle from './SectionTitle.jsx'
import ProjectFilter from './ProjectFilter.jsx'
import ProjectCard from './ProjectCard.jsx'
import projects from '../data/projects.js'
import './Projects.css'

// Build the button list from the data, so a new category gets a button
// automatically. "All" always comes first.
const categories = ['All']
projects.forEach((project) => {
  if (!categories.includes(project.category)) {
    categories.push(project.category)
  }
})

function countProjects(category) {
  if (category === 'All') {
    return projects.length
  }
  return projects.filter((project) => project.category === category).length
}

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')

  // Worked out from state on every render, not stored separately,
  // so it can never get out of sync with the selected button.
  let visibleProjects = projects
  if (activeCategory !== 'All') {
    visibleProjects = projects.filter(
      (project) => project.category === activeCategory
    )
  }

  return (
    <section id="projects" className="projects">
      <div className="projects-inner">
        <SectionTitle title="Projects" subtitle="Platforms I have built and manage" />

        <ProjectFilter
          categories={categories}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
          getCount={countProjects}
        />

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
