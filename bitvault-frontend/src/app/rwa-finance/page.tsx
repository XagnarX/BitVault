'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface PoolStats {
  total_financing: string;
  total_financers: number;
  current_raised: string;
  progress_percentage: number;
  participants: number;
  discount_rate: string;
}

export default function RwaFinancePage() {
  const [formData, setFormData] = useState({
    email: '',
    telegram: '',
    emailAlt: '',
    targetAmount: '',
    minerDetails: ''
  });
  
  const [poolStats, setPoolStats] = useState<PoolStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Fetch pool stats on mount
  useEffect(() => {
    const fetchPoolStats = async () => {
      try {
        setLoading(true);
        const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://bvb.vip.cpolar.cn/api/v1';
        const response = await fetch(`${API_BASE_URL}/rwa/pool-stats`);
        const data = await response.json();
        
        if (data.code === 0) {
          setPoolStats(data.data);
        }
      } catch (error) {
        console.error('[RWA Finance] Error fetching pool stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPoolStats();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.email || !formData.telegram || !formData.targetAmount || !formData.minerDetails) {
      alert('请填写所有必填字段（邮箱、Telegram、目标融资金额、矿机详情）');
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('请输入有效的邮箱地址');
      return;
    }

    // Telegram validation (username or phone)
    const telegramRegex = /^[@+]?[a-zA-Z0-9_]{3,}$/;
    if (!telegramRegex.test(formData.telegram.trim())) {
      alert('请输入有效的 Telegram 用户名（至少3个字符）或手机号');
      return;
    }

    // Target amount validation
    const targetAmount = parseFloat(formData.targetAmount);
    if (isNaN(targetAmount) || targetAmount < 1) {
      alert('目标融资金额至少为 1 BTC');
      return;
    }

    // Miner details length validation (max 500 characters)
    if (formData.minerDetails.length > 500) {
      alert('矿机详情不能超过 500 个字符');
      return;
    }

    if (formData.minerDetails.length < 10) {
      alert('矿机详情至少需要 10 个字符');
      return;
    }

    try {
      setSubmitting(true);
      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://bvb.vip.cpolar.cn/api/v1';

      const response = await fetch(`${API_BASE_URL}/rwa/applications`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          telegram: formData.telegram,
          email_alt: formData.emailAlt,
          target_amount: formData.targetAmount,
          miner_details: formData.minerDetails,
        }),
      });

      const data = await response.json();

      if (data.code === 0) {
        // Reset form
        setFormData({
          email: '',
          telegram: '',
          emailAlt: '',
          targetAmount: '',
          minerDetails: ''
        });

        // Show success message from backend
        alert(`✅ 申请提交成功！\n\n${data.data.message || '我们已经收到您的融资申请，团队会尽快与您联系。\n\n申请编号：' + data.data.application_id + '\n\n请注意查收邮件和 Telegram 消息。'}`);
      } else {
        alert(`提交失败: ${data.message || '请稍后重试'}`);
      }
    } catch (error) {
      console.error('[RWA Finance] Error submitting application:', error);
      alert('提交失败，请检查网络连接后重试');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">
            BitVault Protocol: 算力资产融资解决方案
          </h1>
          <h2 className="text-3xl font-semibold text-gray-300 mb-12">
            释放未来收益，驱动当前增长
          </h2>

          <div className="space-y-4 text-lg text-gray-300 max-w-4xl mx-auto">
            <p>拥有优质比特币算力？ 无需等待产出周期</p>
            <p>通过BitVault，您的未来一年算力收益权可即时转化为RWA融资代币rvBTC</p>
            <p>按当前市场折现率快速获得BTC现货资本，让现金流不再滞后于价值创造</p>
          </div>

          <div className="mt-12 space-y-3">
            <div className="text-2xl">
              <span className="text-gray-300">发行规定：</span>
              <span className="text-orange-500 font-bold">1 rvBTC = 1 BTC未来算力产出</span>
            </div>
            <div className="text-xl text-gray-300">
              当前市场折现率 <span className="text-orange-500 font-semibold">BTC : rvBTC = {poolStats?.discount_rate || '0.7:1'}</span>
            </div>
          </div>
        </div>

        {/* Statistics Section */}
        <div className="bg-[#1a1a1a] border border-gray-800 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold mb-8">当前 BTC 算力融资池</h2>

          {loading ? (
            <div className="text-center py-8 text-gray-400">加载中...</div>
          ) : poolStats ? (
            <>
              <div className="grid grid-cols-2 gap-6 mb-6">
                {/* Total Financing */}
                <div className="bg-black border border-gray-900 rounded-xl p-6">
                  <div className="text-gray-400 text-sm mb-2">当前算力融资总额</div>
                  <div className="text-4xl font-bold">{poolStats.total_financing} rvBTC</div>
                </div>

                {/* Number of Financers */}
                <div className="bg-black border border-gray-900 rounded-xl p-6">
                  <div className="text-gray-400 text-sm mb-2">算力融资人数</div>
                  <div className="text-4xl font-bold">{poolStats.total_financers}</div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6">
                {/* Current Raised */}
                <div className="bg-black border border-gray-900 rounded-xl p-6">
                  <div className="text-gray-400 text-sm mb-2">当前募资总额</div>
                  <div className="text-4xl font-bold">{poolStats.current_raised} BTC</div>
                </div>

                {/* Progress */}
                <div className="bg-black border border-gray-900 rounded-xl p-6">
                  <div className="text-gray-400 text-sm mb-2">融资进度</div>
                  <div className="text-4xl font-bold text-orange-500">{poolStats.progress_percentage}%</div>
                </div>

                {/* Participants */}
                <div className="bg-black border border-gray-900 rounded-xl p-6">
                  <div className="text-gray-400 text-sm mb-2">参与人数</div>
                  <div className="text-4xl font-bold">{poolStats.participants.toLocaleString()}</div>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-8 text-red-400">加载失败，请刷新页面</div>
          )}
        </div>

        {/* Application Form */}
        <div className="bg-[#1a1a1a] border border-gray-800 rounded-2xl p-8">
          <h2 className="text-3xl font-bold text-orange-500 mb-8">申请算力RWA融资</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* First Row - 3 inputs */}
            <div className="grid grid-cols-3 gap-6">
              <input
                type="text"
                placeholder="邮箱"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-[#0a0a0a] border border-gray-800 rounded-xl px-6 py-4 outline-none text-lg placeholder:text-gray-500"
              />
              <input
                type="text"
                placeholder="telegram"
                value={formData.telegram}
                onChange={(e) => setFormData({ ...formData, telegram: e.target.value })}
                className="bg-[#0a0a0a] border border-gray-800 rounded-xl px-6 py-4 outline-none text-lg placeholder:text-gray-500"
              />
              <input
                type="email"
                placeholder="email"
                value={formData.emailAlt}
                onChange={(e) => setFormData({ ...formData, emailAlt: e.target.value })}
                className="bg-[#0a0a0a] border border-gray-800 rounded-xl px-6 py-4 outline-none text-lg placeholder:text-gray-500"
              />
            </div>

            {/* Target Amount */}
            <div>
              <input
                type="text"
                placeholder="目标融资金额"
                value={formData.targetAmount}
                onChange={(e) => setFormData({ ...formData, targetAmount: e.target.value })}
                className="w-full bg-[#0a0a0a] border border-gray-800 rounded-xl px-6 py-4 outline-none text-lg placeholder:text-gray-500"
              />
              <div className="text-sm text-gray-500 mt-2 ml-2">最低 1 BTC 起</div>
            </div>

            {/* Miner Details */}
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <textarea
                  placeholder="矿机型号及规模（例如：Antminer S19 Pro x 100台，总算力110TH/s）"
                  value={formData.minerDetails}
                  onChange={(e) => setFormData({ ...formData, minerDetails: e.target.value })}
                  rows={4}
                  maxLength={500}
                  className="w-full bg-[#0a0a0a] border border-gray-800 rounded-xl px-6 py-4 outline-none text-lg placeholder:text-gray-500 resize-none"
                />
                <div className="text-sm text-gray-500 mt-2 ml-2">
                  {formData.minerDetails.length}/500 字符
                  {formData.minerDetails.length < 10 && formData.minerDetails.length > 0 && (
                    <span className="text-orange-500 ml-2">至少需要10个字符</span>
                  )}
                </div>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className={`px-10 py-4 rounded-xl font-semibold text-lg transition-colors whitespace-nowrap ${
                  submitting
                    ? 'bg-gray-500 text-gray-300 cursor-not-allowed'
                    : 'bg-orange-500 hover:bg-orange-600 text-white'
                }`}
              >
                {submitting ? '提交中...' : '提交申请'}
              </button>
            </div>

            {/* Notice */}
            <div className="text-sm text-gray-500">
              *提交申请后，算力方负责人将会第一时间，通过联系方式与您联系，请注意查收，谢谢~
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}
