'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useBTCWallet } from '@/hooks/useBTCWallet';
import { authAPI, getAuthToken, saveAuthToken, AUTH_MESSAGE } from '@/lib/api';

interface MetricsData {
  max_transaction_cost: string;
}

interface BalanceData {
  balance: string;
  matured_returns: string;
  pending_returns: string;
  updated_at: string;
}

export default function WithdrawalForm() {
  const { account, isConnected, formatAddress, signMessage } = useBTCWallet();
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [isChecking, setIsChecking] = useState(true);
  const [metrics, setMetrics] = useState<MetricsData | null>(null);
  const [balanceData, setBalanceData] = useState<BalanceData | null>(null);
  const [loadingBalance, setLoadingBalance] = useState(false);
  const router = useRouter();

  // Fetch max transaction cost from API
  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://bvb.vip.cpolar.cn/api/v1';
        const response = await fetch(`${API_BASE_URL}/metrics/realtime`);
        const data = await response.json();

        if (data.code === 0 && data.data) {
          setMetrics({ max_transaction_cost: data.data.max_transaction_cost });
        }
      } catch (error) {
        console.error('Failed to fetch metrics:', error);
      }
    };

    fetchMetrics();
  }, []);

  // Check wallet connection after component mounts
  useEffect(() => {
    console.log('[WithdrawalForm] Initial mount, isConnected:', isConnected, 'account:', account);

    // Give wallet hook time to initialize and check connection state
    const timer = setTimeout(() => {
      console.log('[WithdrawalForm] Timer callback - checking latest state');
      setIsChecking(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  // Monitor wallet connection state after initial check period
  useEffect(() => {
    console.log('[WithdrawalForm] Monitoring - isChecking:', isChecking, 'isConnected:', isConnected, 'account:', account);

    // Only redirect if initial check is done AND wallet is not connected
    if (!isChecking) {
      if (!isConnected) {
        console.log('[WithdrawalForm] Wallet not connected after check, redirecting to /subscribe');
        router.push('/subscribe');
      } else {
        console.log('[WithdrawalForm] Wallet connected, staying on page');
      }
    }
  }, [isChecking, isConnected, router]);

  // Get or create JWT token
  const getToken = async (): Promise<string> => {
    // Check if token exists
    let token = getAuthToken();
    if (token) return token;

    // No token, need to authenticate
    if (!isConnected || !account) {
      throw new Error('Please connect wallet first');
    }

    try {
      // Step 1: Sign fixed message
      const signature = await signMessage(AUTH_MESSAGE);

      // Step 2: Login and get token
      const authResponse = await authAPI.login(account, signature);

      // Save token and wallet address
      saveAuthToken(authResponse.token, authResponse.wallet_address);

      return authResponse.token;
    } catch (error) {
      console.error('Authentication failed:', error);
      throw new Error('Failed to authenticate. Please try again.');
    }
  };

  // Fetch user balance when wallet is connected
  useEffect(() => {
    const fetchBalance = async () => {
      if (!isConnected || !account) {
        setBalanceData(null);
        return;
      }

      setLoadingBalance(true);
      try {
        // Get JWT token
        const token = await getToken();

        // Call balance API
        const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://bvb.vip.cpolar.cn/api/v1';
        const response = await fetch(`${API_BASE_URL}/stake/balance`, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (data.code === 0 && data.data) {
          setBalanceData(data.data);
        }
      } catch (error) {
        console.error('Failed to fetch balance:', error);
        setBalanceData(null);
      } finally {
        setLoadingBalance(false);
      }
    };

    fetchBalance();
  }, [isConnected, account]);

  // Mock data - replace with actual data
  const vBTCBalance = balanceData ? parseFloat(balanceData.balance) : 0;
  const maturedReturns = balanceData ? parseFloat(balanceData.matured_returns) : 0;
  const pendingReturns = balanceData ? parseFloat(balanceData.pending_returns) : 0;

  const handleWithdraw = () => {
    if (!isConnected) {
      alert('请先连接钱包');
      return;
    }
    // TODO: Implement withdrawal logic
    alert(`提款 ${withdrawAmount} vBTC`);
  };

  const handleMaxAmount = () => {
    setWithdrawAmount(maturedReturns.toString());
  };

  // Show loading state while checking wallet
  if (isChecking) {
    return (
      <section className="w-full bg-black text-white py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-400">检查钱包连接...</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-black text-white py-16 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">提现兑换</h1>
          <p className="text-gray-400">质押到期请求兑换BTC</p>
        </div>

        {/* Main Card */}
        <div className="bg-[#1a1a1a] rounded-2xl p-8">
          {/* vBTC Balance Section */}
          <div className="mb-8 pb-8 border-b border-gray-700">
            <div className="flex justify-between items-center mb-4">
              <div>
                <div className="text-gray-400 text-sm mb-1">vBTC余额</div>
                <div className="text-3xl font-bold">{vBTCBalance} vBTC</div>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <span className="text-sm">{account ? formatAddress(account) : '0xE...'}</span>
                <div className="w-8 h-8 bg-orange-500 rounded-full"></div>
              </div>
            </div>
          </div>

          {/* My Holdings Section */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-6">我的持仓</h3>

            <div className="space-y-4">
              {/* Matured Returns */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span className="text-white">到期可赎回额度:</span>
                  <span className="text-orange-500 font-semibold">{maturedReturns} BTC</span>
                </div>
                <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg text-sm transition-colors">
                  查看产品赎回收益说明
                </button>
              </div>

              {/* Pending Returns */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                  <span className="text-white">未到期锁仓金额:</span>
                  <span className="text-white font-semibold">{pendingReturns} BTC</span>
                </div>
                <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg text-sm transition-colors">
                  查看产品锁仓说明
                </button>
              </div>
            </div>
          </div>

          {/* Withdrawal Input Section */}
          <div className="flex gap-4 mb-4">
            <div className="flex-1 bg-black rounded-lg p-4">
              <div className="flex items-center justify-between">
                <input
                  type="text"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  placeholder="输入赎回数量"
                  className="flex-1 bg-transparent text-white text-base outline-none placeholder-gray-500 pr-4"
                />
                <button
                  onClick={handleMaxAmount}
                  className="text-orange-500 hover:text-orange-400 text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  最大数量
                </button>
              </div>
            </div>
            <button
              onClick={handleWithdraw}
              className="bg-orange-500 hover:bg-orange-600 text-black px-6 py-2 rounded-lg font-semibold transition-colors whitespace-nowrap"
            >
              赎回
            </button>
          </div>

          {/* Min Amount */}
          <div className="text-gray-400 text-sm mb-6">最小金额 0.001 BTC</div>

          {/* Transaction Details */}
          <div className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">您将收到</span>
              <span className="text-white">{withdrawAmount || '0.0'} vBTC</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">汇率</span>
              <span className="text-white">1 BTC = 1 vBTC</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">最大交易成本</span>
              <span className="text-white">$ {metrics?.max_transaction_cost || '0.0'}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
