import './ProjectFilter.css'

// A row of buttons, one per category. The parent (Projects) owns the
// selected category; this component only shows it and reports clicks.
function ProjectFilter({ categories, activeCategory, onSelect, getCount }) {
  return (
    <div className="project-filter" role="group" aria-label="Filter projects by category">
      {categories.map((category) => {
        const isActive = category === activeCategory

        return (
          <button
            key={category}
            type="button"
            className={isActive ? 'filter-button active' : 'filter-button'}
            aria-pressed={isActive}
            onClick={() => onSelect(category)}
          >
            {category}
            <span className="filter-count">{getCount(category)}</span>
          </button>
        )
      })}
    </div>
  )
}

export default ProjectFilter
