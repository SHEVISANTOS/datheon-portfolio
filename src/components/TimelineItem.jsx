import './TimelineItem.css'

// One entry on the timeline: a dot on the line, then the details.
function TimelineItem({ item }) {
  return (
    <li className="timeline-item">
      <span className="timeline-dates">{item.dates}</span>
      <h4>{item.title}</h4>
      <p className="timeline-place">{item.place}</p>

      {item.points.length > 0 && (
        <ul className="timeline-points">
          {item.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
    </li>
  )
}

export default TimelineItem
