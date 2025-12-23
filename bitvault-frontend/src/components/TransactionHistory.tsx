'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useBTCWallet } from '@/hooks/useBTCWallet';
import { authAPI, getAuthToken, saveAuthToken, AUTH_MESSAGE } from '@/lib/api';

// Transaction type from API
interface Transaction {
  id: number;
  type: string;
  amount: string;
  currency: string;
  direction: string; // "in" or "out"
  description: string;
  status: string;
  tx_hash?: string;
  created_at: string;
}

// Transaction display format
interface TransactionDisplay {
  id: number;
  type: string;
  date: string;
  amount: number;
  description: string;
}

export default function TransactionHistory() {
  const { account, isConnected, formatAddress, signMessage } = useBTCWallet();
  const [isChecking, setIsChecking] = useState(true);
  const [transactions, setTransactions] = useState<TransactionDisplay[]>([]);
  const [vBTCBalance, setVBTCBalance] = useState<number>(0);
  const [loadingData, setLoadingData] = useState(false);
  const router = useRouter();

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

  // Check wallet connection after component mounts
  useEffect(() => {
    console.log('[TransactionHistory] Initial mount, isConnected:', isConnected, 'account:', account);

    // Give wallet hook time to initialize and check connection state
    const timer = setTimeout(() => {
      console.log('[TransactionHistory] Timer callback - checking latest state');
      setIsChecking(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  // Monitor wallet connection state after initial check period
  useEffect(() => {
    console.log('[TransactionHistory] Monitoring - isChecking:', isChecking, 'isConnected:', isConnected, 'account:', account);

    // Only redirect if initial check is done AND wallet is not connected
    if (!isChecking) {
      if (!isConnected) {
        console.log('[TransactionHistory] Wallet not connected after check, redirecting to /subscribe');
        router.push('/subscribe');
      } else {
        console.log('[TransactionHistory] Wallet connected, staying on page');
      }
    }
  }, [isChecking, isConnected, router]);

  // Fetch transaction history from API
  useEffect(() => {
    const fetchTransactions = async () => {
      if (!isConnected || !account || isChecking) {
        return;
      }

      setLoadingData(true);
      try {
        // Get JWT token
        const token = await getToken();

        // Call transaction history API
        const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://bvb.vip.cpolar.cn/api/v1';
        const response = await fetch(`${API_BASE_URL}/transactions/history`, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (data.code === 0 && data.data) {
          // Set total balance
          const balance = parseFloat(data.data.total_balance || '0');
          setVBTCBalance(balance);

          // Transform API transactions to display format
          const txList: TransactionDisplay[] = data.data.transactions.map((tx: Transaction) => {
            // Format date from "2006-01-02 15:04:05" to "2025.1.1 13:00"
            const dateObj = new Date(tx.created_at);
            const formattedDate = `${dateObj.getFullYear()}.${dateObj.getMonth() + 1}.${dateObj.getDate()} ${dateObj.getHours()}:${String(dateObj.getMinutes()).padStart(2, '0')}`;

            // Parse amount with direction
            let amount = parseFloat(tx.amount);
            if (tx.direction === 'out') {
              amount = -amount;
            }

            // Map type names
            const typeMap: Record<string, string> = {
              'stake': '质押',
              'airdrop': '质押空投',
              'swap': 'Swap交易',
              'redeem': '到期赎回',
              'withdraw': '提取',
            };

            return {
              id: tx.id,
              type: typeMap[tx.type] || tx.type,
              date: formattedDate,
              amount: amount,
              description: tx.description,
            };
          });

          setTransactions(txList);
          console.log('[TransactionHistory] Loaded transactions:', txList.length);
        } else {
          console.error('[TransactionHistory] API error:', data.message);
        }
      } catch (error) {
        console.error('[TransactionHistory] Failed to fetch transactions:', error);
      } finally {
        setLoadingData(false);
      }
    };

    fetchTransactions();
  }, [isConnected, account, isChecking]);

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
          <h1 className="text-4xl font-bold">vBTC交易记录</h1>
        </div>

        {/* Main Card */}
        <div className="bg-[#1a1a1a] rounded-2xl p-8">
          {/* vBTC Balance Section */}
          <div className="mb-8 pb-8 border-b border-gray-700">
            <div className="flex justify-between items-center mb-4">
              <div>
                <div className="text-gray-400 text-sm mb-1">vBTC余额</div>
                <div className="text-3xl font-bold">
                  {loadingData ? (
                    <span className="text-gray-500">加载中...</span>
                  ) : (
                    <>{vBTCBalance.toFixed(3)} vBTC</>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <span className="text-sm">{account ? formatAddress(account) : '0xE...'}</span>
                <div className="w-8 h-8 bg-orange-500 rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Transaction History */}
          <div>
            <h3 className="text-lg font-semibold mb-6">交易历史</h3>

            {loadingData ? (
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                  <p className="text-gray-400 text-sm">加载交易历史...</p>
                </div>
              </div>
            ) : transactions.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                暂无交易记录
              </div>
            ) : (
              <div className="space-y-1">
                {transactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="flex items-center justify-between py-4 border-b border-gray-800 hover:bg-black/30 transition-colors rounded px-4"
                  >
                    <div className="flex-1">
                      <div className="text-white font-medium mb-1">{tx.type}</div>
                      <div className="text-gray-400 text-sm">{tx.date}</div>
                      {tx.description && (
                        <div className="text-gray-500 text-xs mt-1">{tx.description}</div>
                      )}
                    </div>
                    <div
                      className={`text-lg font-semibold ${
                        tx.amount > 0 ? 'text-orange-500' : 'text-white'
                      }`}
                    >
                      {tx.amount > 0 ? '+' : ''}{tx.amount.toFixed(2)} vBTC
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
