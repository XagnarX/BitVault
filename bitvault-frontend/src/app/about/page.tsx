import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AboutHero from '@/components/AboutHero';
import ProjectAdvantages from '@/components/ProjectAdvantages';
import SolutionFlow from '@/components/SolutionFlow';
import EconomicSystem from '@/components/EconomicSystem';
import TeamSection from '@/components/TeamSection';
import Roadmap from '@/components/Roadmap';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <AboutHero />
      <ProjectAdvantages />
      <SolutionFlow />
      <EconomicSystem />
      <TeamSection />
      <Roadmap />
      <Footer />
    </main>
  );
}