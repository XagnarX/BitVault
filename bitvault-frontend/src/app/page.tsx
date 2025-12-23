import Header from '@/components/Header';
import NewHeroSection from '@/components/NewHeroSection';
import StakeAndEarn from '@/components/StakeAndEarn';
import MinerFinancing from '@/components/MinerFinancing';
import DeFiIntegrations from '@/components/DeFiIntegrations';
import CommunitySection from '@/components/CommunitySection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <NewHeroSection />
      <StakeAndEarn />
      <MinerFinancing />
      <DeFiIntegrations />
      <CommunitySection />
      <Footer />
    </div>
  );
}