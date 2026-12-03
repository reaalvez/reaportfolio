import AboutSection from "./AboutSection";
import ContactSection from "./ContactSection";
import CurrentlyCard from "./CurrentlyCard";
import FeaturedProject from "./FeaturedProject";
import GitHubCard from "./GitHubCard";
import PrinciplesSection from "./PrinciplesSection";
import ProfileHeader from "./ProfileHeader";
import SiteFooter from "./SiteFooter";
import StackSection from "./StackSection";

export default function PortfolioPage() {
  return (
    <div
      className="min-h-screen bg-cream bg-[linear-gradient(rgba(7,28,61,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(7,28,61,0.03)_1px,transparent_1px)] [background-size:48px_48px]"
      id="top"
    >
      <main className="mx-auto max-w-[1200px] px-6 pt-11 pb-7 max-[620px]:px-3 max-[620px]:pt-4 max-[620px]:pb-5">
        <ProfileHeader />
        <div className="mt-4 grid grid-cols-[1.55fr_0.75fr] gap-4 max-[850px]:grid-cols-1">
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
  );
}
