'use client';

import { useBTCWallet } from '@/hooks/useBTCWallet';
import { useWalletModal } from '@/hooks/useWalletModal';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  const { account, balance, network, isConnected, disconnectWallet, formatAddress } = useBTCWallet();
  const { openModal } = useWalletModal();
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [showCopyToast, setShowCopyToast] = useState(false);
  const pathname = usePathname();

  // Determine action button based on current page
  const getActionButton = () => {
    if (pathname === '/stake') {
      return { text: 'Stake', href: '/stake-action' };
    } else if (pathname === '/finance') {
      return { text: 'RWA Finance', href: '/rwa-finance' };
    }
    // Default to Stake for other pages
    return { text: 'Stake', href: '/stake' };
  };

  const actionButton = getActionButton();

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
      setShowAccountMenu(!showAccountMenu);
    } else {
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
    <header className="w-full bg-black text-white px-6 py-4">
      <nav className="max-w-7xl mx-auto flex items-center">
        {/* Logo */}
        <Link href="/" className="cursor-pointer">
          <Image
            src="/images/logo.png"
            alt="BitVault"
            width={240}
            height={80}
            className="object-contain"
          />
        </Link>

        {/* Navigation Links - Close to logo */}
        <div className="hidden md:flex items-center ml-12 space-x-8">
          <Link
            href="/stake"
            className={`transition-colors ${
              pathname === '/stake'
                ? 'text-white font-semibold border-b-2 border-orange-500 pb-1'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Stake & Earn
          </Link>
          <Link
            href="/finance"
            className={`transition-colors ${
              pathname === '/finance'
                ? 'text-white font-semibold border-b-2 border-orange-500 pb-1'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Miner RVBTC Financing
          </Link>
        </div>

        {/* Action Buttons - Push to right */}
        <div className="flex items-center space-x-4 ml-auto">
          <Link href={actionButton.href}>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg transition-colors">
              {actionButton.text}
            </button>
          </Link>

          {/* Network Display (when connected) - Hide on homepage */}
          {pathname !== '/' && isConnected && (
            <div className={`flex items-center space-x-2 bg-gray-900 px-4 py-2 rounded-lg ${networkInfo.color}`}>
              <span className="text-lg">{networkInfo.emoji}</span>
              <span className="font-semibold">{networkInfo.name}</span>
            </div>
          )}

          {/* Wallet Button - Hide on homepage */}
          {pathname !== '/' && (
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

              {/* Account Dropdown Menu */}
              {isConnected && showAccountMenu && (
                <div className="absolute right-0 mt-2 w-72 bg-[#1a1a1a] border border-gray-700 rounded-lg shadow-xl z-50">
                  <div className="p-4 space-y-4">
                    {/* Balance Info */}
                    <div>
                      <div className="text-gray-400 text-xs mb-1">余额</div>
                      <div className="text-white font-semibold text-lg">
                        {balance !== null ? `${balance.toFixed(8)} BTC` : '加载中...'}
                      </div>
                    </div>

                    {/* Account Address - Click to copy */}
                    <div>
                      <div className="text-gray-400 text-xs mb-1">钱包地址</div>
                      <div
                        onClick={handleCopyAddress}
                        className="text-white font-mono text-sm break-all bg-black/30 p-2 rounded cursor-pointer hover:bg-black/50 transition-colors"
                        title="点击复制地址"
                      >
                        {formatAddress(account!)}
                      </div>
                    </div>

                    {/* Disconnect Button */}
                    <button
                      onClick={() => {
                        disconnectWallet();
                        setShowAccountMenu(false);
                      }}
                      className="w-full bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-lg transition-colors font-medium"
                    >
                      🔌 断开钱包连接
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Click outside to close menu */}
      {showAccountMenu && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowAccountMenu(false)}
        ></div>
      )}

      {/* Copy Success Toast */}
      {showCopyToast && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-in-right flex items-center space-x-2">
          <span className="text-xl">✓</span>
          <span>地址已复制</span>
        </div>
      )}
    </header>
  );
}
