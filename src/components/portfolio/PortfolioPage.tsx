import AboutSection from "./AboutSection"
import ContactSection from "./ContactSection"
import CurrentlyCard from "./CurrentlyCard"
import FeaturedProject from "./FeaturedProject"
import GitHubCard from "./GitHubCard"
import PrinciplesSection from "./PrinciplesSection"
import ProfileHeader from "./ProfileHeader"
import SiteFooter from "./SiteFooter"
import StackSection from "./StackSection"

export default function PortfolioPage() {
  return (
    <div className="site-shell" id="top">
      <main className="portfolio-wrap">
        <ProfileHeader />
        <div className="bento-grid">
          <AboutSection />
          <CurrentlyCard />
          <FeaturedProject />
          <StackSection />
          <GitHubCard />
          <PrinciplesSection />
          <ContactSection />
        </div>
        <SiteFooter />
      </main>
    </div>
  )
}
