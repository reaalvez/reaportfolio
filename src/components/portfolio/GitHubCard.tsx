import Icon from "./Icon"
import SectionLabel from "./SectionLabel"

export default function GitHubCard() {
  return (
    <aside className="card github-card">
      <SectionLabel>GitHub</SectionLabel>
      <Icon name="github" size={38} />
      <h2>See what I&apos;m building.</h2>
      <p>Browse my public experiments, source code, and works in progress.</p>
      <a href="https://github.com/reaalvez?tab=repositories" target="_blank" rel="noreferrer">
        All repositories <Icon name="arrow" size={15} />
      </a>
    </aside>
  )
}
