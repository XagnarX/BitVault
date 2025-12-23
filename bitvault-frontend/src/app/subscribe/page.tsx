import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SubscribeHero from '@/components/SubscribeHero';
import SubscriptionForm from '@/components/SubscriptionForm';
import VBTCStats from '@/components/VBTCStats';
import FAQ from '@/components/FAQ';

export default function SubscribePage() {
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <SubscribeHero />
      <SubscriptionForm />
      <VBTCStats />
      <FAQ />
      <Footer />
    </main>
  );
}