'use client';

import { useBTCWallet, WalletType } from '@/hooks/useBTCWallet';
import { useWalletModal } from '@/hooks/useWalletModal';
import WalletSelectModal from '@/components/WalletSelectModal';

export default function GlobalWalletModal() {
  const { connectWallet, isWalletInstalled } = useBTCWallet();
  const { isOpen, closeModal } = useWalletModal();

  const handleWalletSelect = async (walletType: WalletType) => {
    closeModal();
    try {
      await connectWallet(walletType);
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    }
  };

  return (
    <WalletSelectModal
      isOpen={isOpen}
      onClose={closeModal}
      onSelectWallet={handleWalletSelect}
      isWalletInstalled={isWalletInstalled}
    />
  );
}
