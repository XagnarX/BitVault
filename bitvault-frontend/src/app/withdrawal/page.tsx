'use client';

import Footer from '@/components/Footer';
import WithdrawalForm from '@/components/WithdrawalForm';
import StakeNavigation from '@/components/StakeNavigation';

export default function WithdrawalPage() {
  return (
    <main className="min-h-screen bg-black">
      <StakeNavigation 
        activeTab="withdrawal"
      />
      <WithdrawalForm />
      <Footer />
    </main>
  );
}
