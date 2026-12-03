"use client"

import { useState } from "react"
import jennylynPortrait from "../../assets/jennylyn-portrait.jpg"
import Icon from "./Icon"

export default function ProfileHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="profile-card">
      <button className="menu-button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label={menuOpen ? "Close menu" : "Open menu"}>
        <Icon name={menuOpen ? "x" : "menu"} />
      </button>
      <nav className={menuOpen ? "quick-nav open" : "quick-nav"} aria-label="Main navigation">
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
        <a href="#stack" onClick={() => setMenuOpen(false)}>Stack</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
      </nav>
      <div className="portrait-panel"><div className="portrait-box"><img src={jennylynPortrait} alt="Jennylyn Rea Alvez" /></div></div>
      <div className="profile-main">
        <div>
          <div className="profile-title"><h1>Jennylyn Rea Alvez</h1><span className="verified" aria-label="Profile">JRA</span></div>
          <div className="profile-meta">
            <strong>Aspiring Full-Stack Developer</strong><i />
            <span><Icon name="map" size={14} /> Zambales, Philippines</span><i />
            <span className="available"><b /> Open to opportunities</span>
          </div>
          <p className="profile-bio">I explore technologies, build software, and turn ideas into practical solutions—with a growing focus on modern web development.</p>
        </div>
        <div className="profile-footer">
          <div className="stats"><div><strong>03</strong><span>Public repos</span></div><div><strong>13</strong><span>Technologies</span></div><div><strong>01</strong><span>Featured build</span></div></div>
          <div className="profile-actions">
            <a className="button primary" href="mailto:alvezjennylynrhea@gmail.com"><Icon name="mail" size={15} /> Get in touch</a>
            <a className="icon-button" href="https://github.com/reaalvez" target="_blank" rel="noreferrer" aria-label="GitHub profile"><Icon name="github" size={18} /></a>
          </div>
        </div>
      </div>
    </header>
  )
}
