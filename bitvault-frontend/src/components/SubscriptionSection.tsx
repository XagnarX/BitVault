import Link from 'next/link';

export default function SubscriptionSection() {
  return (
    <section className="w-full bg-black text-white px-6">
      <div className="max-w-7xl mx-auto">
        {/* Progress Section */}
        <div className="bg-[#1a1a1a] rounded-2xl p-8 mb-8">
          {/* Section Header - moved inside card */}
          <div className="mb-6">
            <div className="text-xl flex items-center gap-2 mb-4">
              <span className="text-white">本期</span>
              <span className="text-white">VBTC 认购</span>
              <span className="text-white">————</span>
              <span className="text-white">SP1期XX产品</span>
              <span className="bg-orange-500 text-black px-3 py-1 rounded text-sm font-semibold">1年期产品</span>
            </div>
          </div>
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-400">认购进度</span>
            <span className="text-2xl font-bold">68%</span>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-700 rounded-full h-3 mb-6">
            <div className="bg-orange-500 h-3 rounded-full transition-all duration-500 ease-out" style={{width: '68%'}}></div>
          </div>

          {/* Timeline */}
          <div className="bg-black rounded-lg p-4 mb-8">
            <div className="text-sm text-gray-400 mb-4">
              <span>认购时间: 2025.8.22 ~ 2025.8.31</span>
              <span className="ml-8">赎回时间: 2026.9.1</span>
            </div>
            
            <p className="text-gray-400 text-sm">
              注: 最小认购数额为手续费(0.001BTC), 最大单笔认购金额, 认购金额将根据用户认购交易时间的比特币设定。
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-black rounded-lg p-6">
              <div className="text-gray-400 text-sm mb-2">认购总额</div>
              <div className="text-2xl font-bold">10 BTC</div>
            </div>
            <div className="bg-black rounded-lg p-6">
              <div className="text-gray-400 text-sm mb-2">到账数量</div>
              <div className="text-2xl font-bold">1.202 BTC</div>
            </div>
            <div className="bg-black rounded-lg p-6">
              <div className="text-gray-400 text-sm mb-2">参与人数</div>
              <div className="text-2xl font-bold">15</div>
            </div>
          </div>

          {/* Subscription Input */}
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-1">
                <input 
                  type="text" 
                  placeholder="输入认购金额"
                  className="w-full bg-black rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none"
                />
              </div>
              <Link href="/subscribe">
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors whitespace-nowrap">
                  立即认购
                </button>
              </Link>
            </div>
            <div className="text-gray-400">起投金额 0.001 BTC</div>
          </div>
        </div>
      </div>
    </section>
  );
}