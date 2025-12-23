'use client';

import { ReactNode } from 'react';
import { WalletModalProvider } from '@/hooks/useWalletModal';
import GlobalWalletModal from '@/components/GlobalWalletModal';

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <WalletModalProvider>
      {children}
      <GlobalWalletModal />
    </WalletModalProvider>
  );
}
