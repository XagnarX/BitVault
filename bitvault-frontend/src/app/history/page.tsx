'use client';

import Footer from '@/components/Footer';
import TransactionHistory from '@/components/TransactionHistory';
import StakeNavigation from '@/components/StakeNavigation';

export default function HistoryPage() {
  return (
    <main className="min-h-screen bg-black">
      <StakeNavigation 
        activeTab="details"
      />
      <TransactionHistory />
      <Footer />
    </main>
  );
}
