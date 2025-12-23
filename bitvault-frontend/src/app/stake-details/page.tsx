'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import StakeNavigation from '@/components/StakeNavigation';
import Footer from '@/components/Footer';

// Airdrop detail from API
interface AirdropDetail {
  amount: string;
  date: string;
}

// Stake order from API
interface StakeOrder {
  stake_id: string;
  period: string;
  stake_amount: string;
  stake_time: string;
  maturity_time: string;
  status: string; // "staking" or "matured"
  current_earnings: string;
  airdrops: AirdropDetail[];
}

export default function StakeDetailsPage() {
  const router = useRouter();
  const [balance, setBalance] = useState<string>('0');
  const [walletAddress, setWalletAddress] = useState<string>('');
  const [stakeOrders, setStakeOrders] = useState<StakeOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchTrigger, setFetchTrigger] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('jwt_token');
        const address = localStorage.getItem('wallet_address');

        if (!token || !address) {
          setLoading(false);
          return;
        }

        setWalletAddress(address);

        const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://bvb.vip.cpolar.cn/api/v1';
        const url = `${API_BASE_URL}/stake/orders`;

        // Fetch stake orders
        const response = await fetch(url, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (data.code === 0) {
          setBalance(data.data.total_balance);
          setStakeOrders(data.data.stakes || []);
        }
      } catch (error) {
        console.error('[StakeDetails] Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [fetchTrigger]);

  // Listen for wallet connection events
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'jwt_token' || e.key === 'wallet_address') {
        setFetchTrigger(prev => prev + 1);
      }
    };

    const handleWalletConnected = () => {
      setTimeout(() => {
        setFetchTrigger(prev => prev + 1);
      }, 500);
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('walletConnected', handleWalletConnected);

    // Periodic check
    const checkInterval = setInterval(() => {
      const token = localStorage.getItem('jwt_token');
      const address = localStorage.getItem('wallet_address');
      if (token && address && balance === '0' && stakeOrders.length === 0) {
        setFetchTrigger(prev => prev + 1);
      }
    }, 2000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('walletConnected', handleWalletConnected);
      clearInterval(checkInterval);
    };
  }, [balance, stakeOrders.length]);

  const formatAddress = (address: string) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white">
        <StakeNavigation activeTab="details" />
        <main className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center text-gray-400">加载中...</div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation Bar */}
      <StakeNavigation activeTab="details" />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Title */}
        <h1 className="text-5xl font-bold text-center mb-16">质押收益</h1>

        {/* Content Card */}
        <div className="bg-[#1a1a1a] border border-gray-800 rounded-2xl p-8">
          {/* VBTC Balance Section */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="text-gray-400 text-sm mb-2">VBTC余额</div>
              <div className="text-5xl font-bold">{balance} VBTC</div>
            </div>
            <div className="bg-gray-800 px-4 py-2 rounded-lg">
              <span className="text-sm text-gray-300">{formatAddress(walletAddress)}</span>
            </div>
          </div>

          <div className="border-t border-gray-700 my-8"></div>

          {/* Stake Orders History */}
          <div>
            <h2 className="text-xl font-semibold mb-6">质押历史</h2>

            {stakeOrders.length === 0 ? (
              <div className="text-center text-gray-400 py-8">
                暂无质押记录
              </div>
            ) : (
              <div className="space-y-4">
                {stakeOrders.map((order, index) => (
                  <div
                    key={index}
                    className={`rounded-xl p-6 border-2 ${
                      order.status === 'matured'
                        ? 'border-yellow-600 bg-[#0a0a0a]'
                        : 'border-blue-600 bg-[#0a0a0a]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      {/* Left Side */}
                      <div className="space-y-3">
                        <div className="text-xl font-bold">
                          {order.stake_id} {order.period}
                        </div>
                        <div className="text-gray-300">
                          <span className="text-gray-400">质押时间：</span>
                          <span>{order.stake_time}</span>
                        </div>
                        <div className="text-gray-300">
                          <span className="text-gray-400">可赎回时间：</span>
                          <span>{order.maturity_time}</span>
                          <span className={`ml-2 ${
                            order.status === 'matured' ? 'text-green-500' : 'text-red-500'
                          }`}>
                            {order.status === 'matured' ? '已到期' : '未到期'}
                          </span>
                        </div>
                      </div>

                      {/* Center - Status Button */}
                      <div>
                        <button
                          onClick={() => {
                            if (order.status === 'matured') {
                              router.push('/withdrawal');
                            }
                          }}
                          className={`px-8 py-3 rounded-lg font-semibold text-lg ${
                            order.status === 'matured'
                              ? 'bg-green-500 hover:bg-green-600 text-white cursor-pointer'
                              : 'bg-orange-500 text-black cursor-default'
                          }`}
                        >
                          {order.status === 'matured' ? '可提现' : '质押中'}
                        </button>
                      </div>

                      {/* Right Side */}
                      <div className="text-right space-y-4">
                        <div>
                          <div className="text-gray-400 text-sm mb-1">认购金额：</div>
                          <div className="text-orange-500 font-bold text-2xl">
                            {parseFloat(order.stake_amount).toFixed(1)} BTC
                          </div>
                        </div>
                        <div>
                          <div className="text-gray-400 text-sm mb-1">当前累计收益：</div>
                          <div className="text-green-500 font-bold text-2xl">
                            {parseFloat(order.current_earnings).toFixed(1)} VBTC
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
