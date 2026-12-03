import Icon from "./Icon"
import SectionLabel from "./SectionLabel"

export default function FeaturedProject() {
  return (
    <section className="card project-card" id="work"><SectionLabel>Featured project</SectionLabel><div className="project-layout">
      <div className="project-copy"><div className="project-number">01 / FULL-STACK</div><h2>SchedWeave</h2><p>A self-hosted workspace for keeping schedules organized and structured, combining a React frontend, FastAPI services, PostgreSQL, and a dedicated solver worker.</p><div className="tag-list"><span>React 19</span><span>FastAPI</span><span>PostgreSQL</span><span>Docker</span></div><a className="text-link" href="https://github.com/reaalvez/SchedWeave" target="_blank" rel="noreferrer">View repository <Icon name="arrow" size={15} /></a></div>
      <div className="project-visual"><div className="schedule-ui"><div className="ui-top"><i /><i /><i /><span>SchedWeave</span></div><div className="ui-body"><div className="ui-side"><b /><b /><b /><b /></div><div className="ui-grid">{[0, 1, 2, 3, 4, 5].map((item) => <i key={item} />)}<span className="event one">Focus block</span><span className="event two">Build API</span></div></div></div></div>
    </div></section>
  )
}
