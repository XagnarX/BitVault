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

export default function StakeAndEarn() {
  const [metrics, setMetrics] = useState<MetricsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch metrics from backend API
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

    // Refresh every 30 seconds
    const interval = setInterval(fetchMetrics, 30000);
    return () => clearInterval(interval);
  }, []);

  // Format TVL with commas
  const formatTVL = (tvl: string) => {
    const num = parseFloat(tvl);
    return `$${num.toLocaleString('en-US')}`;
  };

  return (
    <section className="w-full bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16">Stake and Earn</h2>

        <div className="flex items-start justify-center gap-20 max-w-5xl mx-auto">
          {/* APR */}
          <div className="text-center flex-1">
            <div className="text-7xl font-bold text-orange-500 mb-6">
              {loading ? '...' : `${metrics?.apr || '6.5'}%`}
            </div>
            <div className="text-3xl font-semibold text-gray-300 mb-3">APR*</div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-md mx-auto text-left">
              *Based on 7 day trailing APR.<br />
              Past performance is not a guarantee of future performance
            </p>
          </div>

          {/* Vertical Divider */}
          <div className="w-[3px] h-40 bg-white"></div>

          {/* TVL */}
          <div className="text-center flex-1">
            <div className="text-7xl font-bold text-orange-500 mb-6">
              {loading ? '...' : formatTVL(metrics?.tvl || '0')}
            </div>
            <div className="text-3xl font-semibold text-gray-300">TVL</div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center mt-16">
          <Link href="/stake">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-lg font-semibold text-lg transition-colors">
              How to Earn ?
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
