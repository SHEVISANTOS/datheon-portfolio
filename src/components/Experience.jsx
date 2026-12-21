import SectionTitle from './SectionTitle.jsx'
import TimelineItem from './TimelineItem.jsx'
import { work, education } from '../data/experience.js'
import './Experience.css'

function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="experience-inner">
        <SectionTitle title="Experience" subtitle="Where I have worked and studied" />

        <div className="experience-columns">
          <div>
            <h3 className="timeline-heading">Work Experience</h3>
            <ul className="timeline">
              {work.map((item) => (
                <TimelineItem key={item.title} item={item} />
              ))}
            </ul>
          </div>

          <div>
            <h3 className="timeline-heading">Education & Certificates</h3>
            <ul className="timeline">
              {education.map((item) => (
                <TimelineItem key={item.title} item={item} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
