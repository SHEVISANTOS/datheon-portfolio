import './ProjectCard.css'

// Shows one project. All the details come in through the "project" prop.
function ProjectCard({ project }) {
  return (
    <article className="project-card">
      {project.image ? (
        <img
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          className="project-image"
        />
      ) : (
        <div className="project-image project-placeholder">
          {project.title}
        </div>
      )}

      <div className="project-body">
        <span className="project-category">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>

        <ul className="project-tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div className="project-links">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-primary"
            >
              Live Demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-outline"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
