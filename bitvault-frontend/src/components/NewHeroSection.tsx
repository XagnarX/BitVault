'use client';

import Link from 'next/link';
import Image from 'next/image';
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

export default function NewHeroSection() {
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

  const formatTVL = (tvl: string) => {
    const num = parseFloat(tvl);
    return `$${num.toLocaleString('en-US')}`;
  };

  return (
    <section className="w-full bg-black text-white px-6 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px] overflow-hidden rounded-2xl">
          {/* Left - Background Image */}
          <div className="relative bg-gray-800">
            <Image
              src="/images/1.jpeg"
              alt="Bitcoin Background"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Right - VBTC Info */}
          <div className="bg-black px-12 py-16 flex flex-col justify-center space-y-10">
            <div>
              <h1 className="text-8xl font-bold mb-4">VBTC</h1>
              <p className="text-xl text-gray-400">
                Turn 21 Million Bitcoins into Interest-Earning Assets
              </p>
            </div>

            {/* APR and TVL Display - 动态获取，获取不到不显示 */}
            {!loading && metrics && (
              <div className="flex items-start gap-8">
                <div className="flex-1">
                  <div className="text-5xl font-bold text-orange-500 mb-2">{metrics.apr}%</div>
                  <div className="text-xl font-bold text-white mb-1">APR*</div>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    *Based on 7 day trailing APR.<br />
                    Past performance is not a guarantee of future performance
                  </p>
                </div>

                {/* Vertical Divider */}
                <div className="w-[2px] h-24 bg-white self-center"></div>

                <div className="flex-1">
                  <div className="text-5xl font-bold text-white mb-2">{formatTVL(metrics.tvl)}</div>
                  <div className="text-xl font-bold text-white">TVL</div>
                </div>
              </div>
            )}

            {/* Loading 状态 */}
            {loading && (
              <div className="flex items-center justify-center h-24">
                <div className="text-gray-400">Loading metrics...</div>
              </div>
            )}

            {/* 获取失败状态 */}
            {!loading && !metrics && (
              <div className="flex items-center justify-center h-24">
                <div className="text-red-400 text-sm">Failed to load metrics from API</div>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-semibold text-white">Bitcoin Holders</span>
                <Link href="/stake">
                  <button className="bg-orange-500 hover:bg-orange-600 text-white px-12 py-3 rounded-xl font-bold text-lg transition-colors w-40 text-center">
                    Stake
                  </button>
                </Link>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-semibold text-white">Bitcoin Miners</span>
                <Link href="/finance">
                  <button className="bg-orange-500 hover:bg-orange-600 text-white px-12 py-3 rounded-xl font-bold text-lg transition-colors w-40 text-center">
                    Finance
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
