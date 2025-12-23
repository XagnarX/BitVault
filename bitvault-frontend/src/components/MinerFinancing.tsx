'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

interface MetricsData {
  apr: string;
  tvl: string;
  total_staked: string;
  total_hashrate: string;
  rvbtc_supply: string;
  active_users: number;
  timestamp: string;
}

export default function MinerFinancing() {
  const [metrics, setMetrics] = useState<MetricsData | null>(null);
  const [loading, setLoading] = useState(true);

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
        setLoading(false);
      }
    };

    fetchMetrics();
    const interval = setInterval(fetchMetrics, 30000);
    return () => clearInterval(interval);
  }, []);

  // Format rVBTC supply with commas
  const formatSupply = (supply: string) => {
    const num = parseInt(supply);
    return num.toLocaleString('en-US');
  };

  return (
    <section className="w-full bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16">Miner Financing</h2>

        {/* Display data only when successfully loaded */}
        {!loading && metrics && (
          <div className="flex items-center justify-center gap-16 max-w-4xl mx-auto">
            {/* rVBTC */}
            <div className="text-center flex-1">
              <div className="text-6xl font-bold text-orange-500 mb-4">
                {formatSupply(metrics.rvbtc_supply)}
              </div>
              <div className="text-2xl font-semibold text-gray-300 mb-2">rVBTC*</div>
              <p className="text-sm text-gray-500 max-w-xs mx-auto">
                通过智能合约在区块链上铸造的vBTC代币，可直接向矿工提供融资以获取矿池力积分作为抵押，
                并随该矿工挖矿中转换为BTC和利息支付。
              </p>
            </div>

            {/* Vertical Divider */}
            <div className="w-[3px] h-32 bg-white"></div>

            {/* Hash Power */}
            <div className="text-center flex-1">
              <div className="text-6xl font-bold text-orange-500 mb-4">
                {metrics.total_hashrate} EH/s
              </div>
              <div className="text-2xl font-semibold text-gray-300">总链上算力</div>
            </div>
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div className="flex items-center justify-center h-32">
            <div className="text-gray-400">Loading metrics...</div>
          </div>
        )}

        {/* Error state - hide content if failed to load */}
        {!loading && !metrics && (
          <div className="flex items-center justify-center h-32">
            <div className="text-red-400 text-sm">Failed to load metrics from API</div>
          </div>
        )}

        {/* CTA Button */}
        <div className="text-center mt-16">
          <Link href="/financing">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-lg font-semibold text-lg transition-colors">
              How to Financing ?
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
