'use client';

import { useBTCWallet } from '@/hooks/useBTCWallet';
import { useWalletModal } from '@/hooks/useWalletModal';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { authAPI, stakeAPI, getAuthToken, saveAuthToken, AUTH_MESSAGE } from '@/lib/api';
import StakeNavigation from '@/components/StakeNavigation';
import Footer from '@/components/Footer';

interface MetricsData {
  apr: string;
  tvl: string;
  total_staked: string;
  total_hashrate: string;
  rvbtc_supply: string;
  active_users: number;
  max_transaction_cost: string;
  timestamp: string;
}

export default function StakeActionPage() {
  const { account, balance, isConnected, sendBTC, signMessage } = useBTCWallet();
  const { openModal } = useWalletModal();
  const [stakeAmount, setStakeAmount] = useState(0);
  const [isStaking, setIsStaking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [metrics, setMetrics] = useState<MetricsData | null>(null);
  const [loadingMetrics, setLoadingMetrics] = useState(true);
  const [vBTCBalance, setVBTCBalance] = useState<string | null>(null);
  const [loadingBalance, setLoadingBalance] = useState(false);
  const router = useRouter();

  const availableBalance = balance !== null ? balance : 0; // Use actual balance, default to 0
  const apr = metrics ? parseFloat(metrics.apr) : 6.5; // Use API data or fallback
  const exchangeRate = 1;
  const platformBTCAddress = process.env.NEXT_PUBLIC_PLATFORM_BTC_ADDRESS || '';

  // Fetch metrics from API
  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://bvb.vip.cpolar.cn/api/v1';
        const response = await fetch(`${API_BASE_URL}/metrics/realtime`);
        const data = await response.json();

        if (data.code === 0 && data.data) {
          setMetrics(data.data);
        }
      } catch (error) {
        console.error('Failed to fetch metrics:', error);
      } finally {
        setLoadingMetrics(false);
      }
    };

    fetchMetrics();
    const interval = setInterval(fetchMetrics, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, []);

  // Fetch user's vBTC balance when wallet is connected
  useEffect(() => {
    const fetchBalance = async () => {
      if (!isConnected || !account) {
        setVBTCBalance(null);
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
          setVBTCBalance(data.data.balance);
        }
      } catch (error) {
        console.error('Failed to fetch vBTC balance:', error);
        setVBTCBalance(null);
      } finally {
        setLoadingBalance(false);
      }
    };

    fetchBalance();
  }, [isConnected, account]);

  // Mock mode for development (disable wallet transfer)
  const isMockMode = !platformBTCAddress || platformBTCAddress === 'tb1q...';

  // Format numbers with commas
  const formatNumber = (value: string | number) => {
    const num = typeof value === 'string' ? parseFloat(value) : value;
    return num.toLocaleString('en-US');
  };

  // Format TVL with $ sign
  const formatTVL = (tvl: string) => {
    const num = parseFloat(tvl);
    return `$ ${num.toLocaleString('en-US')}`;
  };

  const handleMaxClick = () => {
    if (availableBalance > 0) {
      setStakeAmount(availableBalance);
    }
  };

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

  // Handle stake button click
  const handleStakeOrConnect = async () => {
    setError(null);
    setSuccess(null);

    // If not connected, open wallet selection modal
    if (!isConnected || !account) {
      openModal();
      return;
    }

    // Validation
    if (stakeAmount <= 0) {
      setError('请输入有效的质押数量');
      return;
    }

    if (stakeAmount > availableBalance) {
      setError(`余额不足。可用余额: ${availableBalance.toFixed(8)} BTC`);
      return;
    }

    if (availableBalance === 0) {
      setError('钱包余额为 0，请先充值 BTC');
      return;
    }

    setIsStaking(true);

    try {
      let txHash: string;

      if (isMockMode) {
        // Mock mode: Generate fake txHash without wallet interaction
        console.log('⚠️ Mock mode: Skipping wallet transfer');
        console.log('Reason: Platform BTC address not configured or invalid');

        txHash = 'mock_tx_' + Date.now() + '_' + Math.random().toString(36).substring(7);
        console.log('✅ Generated mock txid:', txHash);

        // Wait a bit to simulate transaction
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Show info message instead of error
        console.warn('⚠️ To enable real BTC transfers, set NEXT_PUBLIC_PLATFORM_BTC_ADDRESS in .env.local');
      } else {
        // Real mode: Send BTC to platform address
        console.log(`Sending ${stakeAmount} BTC to ${platformBTCAddress}...`);
        txHash = await sendBTC(platformBTCAddress, stakeAmount);
        console.log('✅ BTC sent, txid:', txHash);
      }

      // Step 2: Get JWT token (authenticate if needed)
      const token = await getToken();

      // Step 3: Submit stake request to backend
      console.log('Submitting stake request to backend...');
      const stakeResponse = await stakeAPI.createStake(
        {
          btc_amount: stakeAmount.toString(),
          tx_hash: txHash,
          wallet_address: account,
        },
        token
      );

      console.log('✅ Stake request submitted:', stakeResponse);

      if (isMockMode) {
        setSuccess(
          `✅ 质押请求已提交（Mock 模式）\n` +
          `模拟交易 ID: ${stakeResponse.stake_id}\n` +
          `⚠️ 这是模拟交易，未发送真实 BTC`
        );
      } else {
        setSuccess(
          `✅ 质押成功！\n` +
          `质押 ID: ${stakeResponse.stake_id}\n` +
          `交易正在确认中，请等待...`
        );
      }

      // Reset form
      setStakeAmount(0);

      // Optionally redirect to history page after 3 seconds
      setTimeout(() => {
        router.push('/history');
      }, 3000);
    } catch (error) {
      console.error('Stake failed:', error);
      setError(error instanceof Error ? error.message : 'Failed to stake. Please try again.');
    } finally {
      setIsStaking(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation Bar */}
      <StakeNavigation activeTab="stake" />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Mock Mode Warning */}
        {isMockMode && (
          <div className="mb-6 bg-yellow-500/10 border border-yellow-500 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <div className="text-yellow-500 text-2xl">⚠️</div>
              <div>
                <p className="text-yellow-500 font-semibold">开发模式 (Mock Mode)</p>
                <p className="text-gray-300 text-sm mt-1">
                  平台 BTC 地址未配置，质押操作将使用模拟交易。
                  <br />
                  请在 <code className="bg-gray-900 px-1 rounded">.env.local</code> 中设置{' '}
                  <code className="bg-gray-900 px-1 rounded">NEXT_PUBLIC_PLATFORM_BTC_ADDRESS</code>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-500/10 border border-red-500 rounded-lg p-4">
            <p className="text-red-500">{error}</p>
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="mb-6 bg-green-500/10 border border-green-500 rounded-lg p-4">
            <p className="text-green-500 whitespace-pre-line">{success}</p>
          </div>
        )}

        {/* Title Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">质押 BTC</h1>
          <p className="text-gray-400 text-lg mb-2">
            质押 BTC 并在质押期间获得 vBTC及其复利利息
          </p>
          <p className="text-gray-300">官方汇率 BTC : vBTC = 1:1</p>
        </div>

        {/* Stake Input Card */}
        <div className="bg-[#1a1a1a] border border-gray-800 rounded-2xl p-8 mb-12 max-w-7xl mx-auto">
          {/* Available Balance */}
          <div className="mb-8">
            <div className="text-gray-400 text-sm mb-2">可供质押</div>
            <div className="text-4xl font-bold mb-6">{availableBalance} BTC</div>

            {/* Slider */}
            <div className="flex items-center space-x-4">
              <input
                type="range"
                min="0"
                max={availableBalance}
                step="0.001"
                value={stakeAmount}
                onChange={(e) => setStakeAmount(parseFloat(e.target.value))}
                className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #f97316 0%, #f97316 ${(stakeAmount / availableBalance) * 100}%, #374151 ${(stakeAmount / availableBalance) * 100}%, #374151 100%)`
                }}
              />
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full"></div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-6 mb-6"></div>

          {/* Stake Amount and APR */}
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
              <div className="text-gray-400 text-sm mb-2">质押数量</div>
              <div className="text-3xl font-bold">{stakeAmount.toFixed(3)} VBTC +</div>
            </div>
            <div>
              <div className="text-gray-400 text-sm mb-2">VBTC APR*</div>
              <div className="text-3xl font-bold text-orange-500 mb-2">{apr}%</div>
              <div className="text-xs text-gray-500">（次日可获得vBTC复利利息）</div>
              <div className="text-xs text-gray-500">基于近7天的数据估算而成，正式的收益以实际提现时主观的收益</div>
            </div>
          </div>

          {/* Input and Stake Button */}
          <div className="flex items-center gap-4 mb-6">
            {/* Input Box */}
            <div className="bg-[#0a0a0a] border border-gray-800 rounded-xl px-6 py-4 flex-1">
              <div className="flex items-center justify-between">
                <input
                  type="number"
                  value={stakeAmount || ''}
                  onChange={(e) => setStakeAmount(parseFloat(e.target.value) || 0)}
                  placeholder="输入BTC质押数量"
                  className="bg-transparent text-xl font-semibold outline-none flex-1 placeholder:text-gray-500 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  step="0.001"
                  min="0.001"
                  max={availableBalance}
                />
                <button
                  onClick={handleMaxClick}
                  className="text-orange-500 hover:text-orange-400 text-sm font-semibold ml-4"
                >
                  最大数量
                </button>
              </div>
            </div>

            {/* Stake Button - Outside on the right */}
            <button
              onClick={handleStakeOrConnect}
              disabled={isStaking || (isConnected && stakeAmount <= 0)}
              className="bg-orange-500 hover:bg-orange-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-10 py-4 rounded-xl font-semibold text-lg transition-colors whitespace-nowrap"
            >
              {isStaking
                ? '处理中...'
                : !isConnected
                  ? '连接钱包并质押'
                  : '质押'}
            </button>
          </div>

          {/* Transaction Details */}
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">您将收到</span>
              <span className="text-white font-semibold">{(stakeAmount * exchangeRate).toFixed(3)} vBTC</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">汇率</span>
              <span className="text-white font-semibold">1 BTC=1 vBTC</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">最大交易成本</span>
              <span className="text-white font-semibold">
                $ {metrics?.max_transaction_cost || '0.0'}
              </span>
            </div>
          </div>
        </div>

        {/* Statistics Section */}
        <div className="bg-[#1a1a1a] border border-gray-800 rounded-2xl p-8 max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">VBTC 协议的统计数据</h2>
            <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm transition-colors">
              <span>🔍</span>
              <span>在 BTCScan 上查看</span>
            </button>
          </div>

          {loadingMetrics ? (
            <div className="text-center text-gray-400 py-12">
              Loading metrics...
            </div>
          ) : metrics ? (
            <div className="grid grid-cols-3 gap-6">
              {/* APR */}
              <div className="bg-black border border-gray-900 rounded-xl p-6">
                <div className="text-gray-400 text-sm mb-2">APR*</div>
                <div className="text-3xl font-bold text-green-500 mb-2">{metrics.apr}%</div>
                <div className="text-xs text-gray-500">估算，不代表最终收益</div>
              </div>

              {/* Total Staked */}
              <div className="bg-black border border-gray-900 rounded-xl p-6">
                <div className="text-gray-400 text-sm mb-2">VBTC的总质押量</div>
                <div className="text-3xl font-bold">{formatNumber(metrics.total_staked)} BTC</div>
              </div>

              {/* Stakers Count */}
              <div className="bg-black border border-gray-900 rounded-xl p-6">
                <div className="text-gray-400 text-sm mb-2">质押者数量</div>
                <div className="text-3xl font-bold">{formatNumber(metrics.active_users)}</div>
              </div>

              {/* Market Value */}
              <div className="bg-black border border-gray-900 rounded-xl p-6">
                <div className="text-gray-400 text-sm mb-2">VBTC的市值</div>
                <div className="text-3xl font-bold">{formatTVL(metrics.tvl)}</div>
              </div>

              {/* My VBTC - Only show when wallet is connected */}
              {isConnected && (
                <div className="bg-black border border-gray-900 rounded-xl p-6 relative">
                  <div className="text-gray-400 text-sm mb-2">我的VBTC</div>
                  {loadingBalance ? (
                    <div className="text-2xl text-gray-400">加载中...</div>
                  ) : vBTCBalance !== null ? (
                    <div className="text-3xl font-bold">{vBTCBalance} VBTC</div>
                  ) : (
                    <div className="text-2xl text-gray-500">--</div>
                  )}

                  {/* History Button in top-right corner */}
                  <button className="absolute top-4 right-4 bg-orange-500 hover:bg-orange-600 px-4 py-1.5 rounded-lg font-semibold text-sm transition-colors">
                    历史明细
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center text-red-400 py-12">
              Failed to load metrics
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
