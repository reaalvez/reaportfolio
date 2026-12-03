import Icon from "./Icon"
import SectionLabel from "./SectionLabel"

export default function CurrentlyCard() {
  return (
    <aside className="card now-card">
      <SectionLabel>Currently</SectionLabel>
      <div className="now-graphic">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <span>
          <Icon name="code" size={26} />
        </span>
      </div>
      <div>
        <span className="status-line">
          <i /> Learning &amp; building
        </span>
        <h3>Growing through hands-on work</h3>
        <p>Exploring full-stack patterns, better interfaces, and useful software.</p>
      </div>
    </aside>
  )
}
