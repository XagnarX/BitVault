'use client';

import { useWallet } from '@/hooks/useWallet';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Image from 'next/image';

export default function SubscribeHeader() {
  const { account, isConnected, isConnecting, connectWallet, disconnectWallet, formatAddress } = useWallet();
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [showDetailsMenu, setShowDetailsMenu] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleWalletClick = () => {
    if (isConnected) {
      setShowAccountMenu(!showAccountMenu);
    } else {
      connectWallet();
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

        {/* Navigation Links - Subscribe Page Only */}
        <div className="hidden md:flex items-center ml-12 space-x-8">
          <Link 
            href="/stake-action" 
            className={`font-medium relative transition-colors ${
              pathname === '/stake-action' ? 'text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            质押
            {pathname === '/stake-action' && (
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-500"></div>
            )}
          </Link>
          <Link
            href="/withdrawal"
            className={`font-medium relative transition-colors ${
              pathname === '/withdrawal' ? 'text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            提现兑换
            {pathname === '/withdrawal' && (
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-500"></div>
            )}
          </Link>

          {/* Details with Hover Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setShowDetailsMenu(true)}
            onMouseLeave={() => setShowDetailsMenu(false)}
          >
            <div className={`font-medium relative transition-colors cursor-pointer ${
              pathname === '/history' || pathname === '/stake-details' ? 'text-white' : 'text-gray-400 hover:text-white'
            }`}>
              明细
              {(pathname === '/history' || pathname === '/stake-details') && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-500"></div>
              )}
            </div>

            {/* Dropdown Menu */}
            {showDetailsMenu && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50">
                <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg shadow-xl px-2 py-2 flex flex-row gap-2">
                  <button
                    onClick={() => router.push('/history')}
                    className={`px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
                      pathname === '/history'
                        ? 'text-white bg-gray-800'
                        : 'text-gray-300 hover:text-white hover:bg-gray-800'
                    }`}
                  >
                    交易记录
                  </button>
                  <button
                    onClick={() => router.push('/stake-details')}
                    className={`px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
                      pathname === '/stake-details'
                        ? 'text-white bg-gray-800'
                        : 'text-gray-300 hover:text-white hover:bg-gray-800'
                    }`}
                  >
                    质押收益
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Wallet Button - Push to right */}
        <div className="flex items-center ml-auto">
          <div className="relative">
            <button
              onClick={handleWalletClick}
              disabled={isConnecting}
              className={`border px-6 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                isConnected
                  ? 'border-green-500 text-green-500 hover:bg-green-500 hover:text-white'
                  : 'border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white'
              } ${isConnecting ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isConnecting ? (
                <>
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                  连接中...
                </>
              ) : isConnected ? (
                <>
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  {formatAddress(account!)}
                </>
              ) : (
                '连接钱包'
              )}
            </button>

            {/* Account Dropdown Menu */}
            {isConnected && showAccountMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-[#1a1a1a] border border-gray-700 rounded-lg shadow-xl z-50">
                <div className="p-4">
                  <div className="text-gray-400 text-sm mb-2">已连接账户</div>
                  <div className="text-white font-mono text-sm mb-4 break-all">{account}</div>
                  <button
                    onClick={() => {
                      disconnectWallet();
                      setShowAccountMenu(false);
                    }}
                    className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition-colors"
                  >
                    断开连接
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Click outside to close menu */}
      {showAccountMenu && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowAccountMenu(false)}
        ></div>
      )}
    </header>
  );
}
