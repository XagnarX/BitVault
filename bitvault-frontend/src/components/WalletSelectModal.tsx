'use client';

import { WalletType } from '@/hooks/useBTCWallet';

interface WalletOption {
  type: WalletType;
  name: string;
  icon: string;
  description: string;
  downloadUrl: string;
}

const walletOptions: WalletOption[] = [
  {
    type: 'unisat',
    name: 'Unisat Wallet',
    icon: '🟠',
    description: 'The first and most popular Bitcoin wallet',
    downloadUrl: 'https://unisat.io/',
  },
  {
    type: 'okx',
    name: 'OKX Wallet',
    icon: '⚫',
    description: 'Multi-chain wallet by OKX exchange',
    downloadUrl: 'https://www.okx.com/web3',
  },
  {
    type: 'wizz',
    name: 'Wizz Wallet',
    icon: '🔮',
    description: 'Advanced Bitcoin wallet for power users',
    downloadUrl: 'https://wizzwallet.io/',
  },
];

interface WalletSelectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectWallet: (type: WalletType) => void;
  isWalletInstalled: (type: WalletType) => boolean;
}

export default function WalletSelectModal({
  isOpen,
  onClose,
  onSelectWallet,
  isWalletInstalled,
}: WalletSelectModalProps) {
  if (!isOpen) return null;

  const handleWalletClick = (wallet: WalletOption) => {
    if (isWalletInstalled(wallet.type)) {
      onSelectWallet(wallet.type);
    } else {
      // Open download page
      window.open(wallet.downloadUrl, '_blank');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-[#1a1a1a] border border-gray-800 rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">选择钱包</h2>
          <p className="text-gray-400 text-sm">
            选择您要连接的 BTC 钱包
          </p>
        </div>

        {/* Wallet Options */}
        <div className="space-y-3">
          {walletOptions.map((wallet) => {
            const installed = isWalletInstalled(wallet.type);

            return (
              <button
                key={wallet.type}
                onClick={() => handleWalletClick(wallet)}
                className="w-full bg-black/50 hover:bg-black/70 border border-gray-800 hover:border-orange-500/50 rounded-xl p-4 transition-all group"
              >
                <div className="flex items-center space-x-4">
                  {/* Icon */}
                  <div className="text-4xl">{wallet.icon}</div>

                  {/* Info */}
                  <div className="flex-1 text-left">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-white font-semibold group-hover:text-orange-500 transition-colors">
                        {wallet.name}
                      </h3>
                      {!installed && (
                        <span className="text-xs bg-gray-800 text-gray-400 px-2 py-0.5 rounded">
                          未安装
                        </span>
                      )}
                    </div>
                    <p className="text-gray-400 text-sm mt-1">
                      {wallet.description}
                    </p>
                  </div>

                  {/* Arrow or Download Icon */}
                  <div className="text-gray-400 group-hover:text-orange-500 transition-colors">
                    {installed ? (
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                        />
                      </svg>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-6 pt-6 border-t border-gray-800">
          <p className="text-gray-500 text-xs text-center">
            没有钱包？点击上方选项下载安装
          </p>
        </div>
      </div>
    </div>
  );
}
