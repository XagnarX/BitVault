'use client';

import { useBTCWallet } from '@/hooks/useBTCWallet';
import { useWalletModal } from '@/hooks/useWalletModal';
import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

interface StakeNavigationProps {
  activeTab?: 'stake' | 'withdrawal' | 'details';
  showTabs?: boolean;
}

export default function StakeNavigation({ 
  activeTab = 'stake', 
  showTabs = true 
}: StakeNavigationProps) {
  const { 
    account, 
    balance, 
    network,
    isConnected, 
    disconnectWallet, 
    formatAddress 
  } = useBTCWallet();
  
  const { openModal } = useWalletModal();
  
  const [showDetailsMenu, setShowDetailsMenu] = useState(false);
  const [showWalletMenu, setShowWalletMenu] = useState(false);
  const [showCopyToast, setShowCopyToast] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  // Debug: Log balance changes
  useEffect(() => {
    console.log('[StakeNavigation] Wallet state updated:', {
      isConnected,
      account,
      balance,
      network
    });
  }, [isConnected, account, balance, network]);

  // Format network display
  const getNetworkDisplay = () => {
    if (!network) return { name: 'Unknown', color: 'text-gray-400', emoji: '🌐' };
    
    if (network === 'testnet') {
      return { name: 'BTC Testnet', color: 'text-yellow-400', emoji: '🧪' };
    } else {
      return { name: 'BTC Mainnet', color: 'text-green-400', emoji: '🌐' };
    }
  };

  const networkInfo = getNetworkDisplay();

  const handleWalletClick = () => {
    if (isConnected) {
      setShowWalletMenu(!showWalletMenu);
    } else {
      // Open global wallet selection modal
      openModal();
    }
  };

  // Copy address to clipboard
  const handleCopyAddress = async () => {
    if (!account) return;
    
    try {
      await navigator.clipboard.writeText(account);
      setShowCopyToast(true);
      setTimeout(() => setShowCopyToast(false), 2000);
    } catch (error) {
      console.error('Failed to copy address:', error);
    }
  };

  return (
    <nav className="w-full bg-black border-b border-gray-800 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left - Logo and Tabs */}
        <div className="flex items-center space-x-12">
          <Link href="/" className="cursor-pointer">
            <Image
              src="/images/logo.png"
              alt="BitVault"
              width={240}
              height={80}
              className="object-contain"
            />
          </Link>

          {showTabs && (
            <div className="flex items-center space-x-8">
              <Link 
                href="/stake-action"
                className={`pb-1 transition-colors ${
                  pathname === '/stake-action' || activeTab === 'stake'
                    ? 'text-white border-b-2 border-orange-500'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                质押
              </Link>
              <Link
                href="/withdrawal"
                className={`pb-1 transition-colors ${
                  pathname === '/withdrawal' || activeTab === 'withdrawal'
                    ? 'text-white border-b-2 border-orange-500'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                提现兑换
              </Link>

              {/* Details with Hover Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setShowDetailsMenu(true)}
                onMouseLeave={() => setShowDetailsMenu(false)}
              >
                <button
                  className={`pb-1 transition-colors ${
                    pathname === '/history' || pathname === '/stake-details' || activeTab === 'details'
                      ? 'text-white border-b-2 border-orange-500'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  明细
                </button>

                {/* Dropdown Menu */}
                {showDetailsMenu && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50">
                    <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg shadow-xl px-2 py-2 flex flex-row gap-2">
                      <Link
                        href="/history"
                        className="px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition-colors whitespace-nowrap"
                      >
                        交易记录
                      </Link>
                      <Link
                        href="/stake-details"
                        className="px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition-colors whitespace-nowrap"
                      >
                        质押收益
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right - Network and Wallet */}
        <div className="flex items-center space-x-4">
          {/* Network Display */}
          {isConnected && (
            <div className={`flex items-center space-x-2 bg-gray-900 px-4 py-2 rounded-lg ${networkInfo.color}`}>
              <span className="text-lg">{networkInfo.emoji}</span>
              <span className="font-semibold">{networkInfo.name}</span>
              {network === 'testnet' && (
                <span className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-0.5 rounded">
                  测试网
                </span>
              )}
            </div>
          )}

          {/* Wallet Button/Menu */}
          <div className="relative">
            <button
              onClick={handleWalletClick}
              className={`border px-6 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                isConnected
                  ? 'border-green-500 text-green-500 hover:bg-green-500 hover:text-white'
                  : 'border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white'
              }`}
            >
              {isConnected ? (
                <>
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  {formatAddress(account!)}
                </>
              ) : (
                'Connect Wallet'
              )}
            </button>

            {/* Wallet Dropdown Menu */}
            {isConnected && showWalletMenu && (
                <div className="absolute right-0 mt-2 w-72 bg-[#1a1a1a] border border-gray-700 rounded-lg shadow-xl z-50">
                  <div className="p-4 space-y-4">
                    {/* Balance Info */}
                    <div>
                      <div className="text-gray-400 text-xs mb-1">余额</div>
                      <div className="text-white font-semibold text-lg">
                        {balance ? `${balance.toFixed(8)} BTC` : '加载中...'}
                      </div>
                    </div>

                    {/* Account Address - Click to Copy */}
                    <div>
                      <div className="text-gray-400 text-xs mb-1">钱包地址</div>
                      <div
                        onClick={handleCopyAddress}
                        className="text-white font-mono text-sm bg-black/30 p-2 rounded cursor-pointer hover:bg-black/50 transition-colors"
                        title="点击复制地址"
                      >
                        {formatAddress(account!)}
                      </div>
                    </div>

                    {/* Disconnect Button */}
                    <button
                      onClick={() => {
                        disconnectWallet();
                        setShowWalletMenu(false);
                      }}
                      className="w-full bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-lg transition-colors font-medium"
                    >
                      🔌 断开钱包连接
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
      </div>

      {/* Click outside to close menu */}
      {showWalletMenu && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowWalletMenu(false)}
        ></div>
      )}

      {/* Copy Success Toast */}
      {showCopyToast && (
        <div className="fixed top-20 right-6 z-50 animate-slide-in-right">
          <div className="bg-green-500 text-white px-4 py-3 rounded-lg shadow-xl flex items-center gap-2">
            <span className="text-lg">✓</span>
            <span className="font-medium">地址已复制到剪贴板</span>
          </div>
        </div>
      )}
    </nav>
  );
}
