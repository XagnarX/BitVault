export default function ChartsAndStats() {
  return (
    <section className="w-full bg-black text-white py-5 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Historical Returns Chart */}
        <div className="bg-[#1a1a1a] rounded-2xl p-8">
          <h3 className="text-xl font-semibold mb-6">历史收益走势</h3>
          
          {/* Chart Area */}
          <div className="relative h-64 mb-4">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-400">
              <span>BTC</span>
              <span>BTC</span>
              <span>BTC</span>
              <span>BTC</span>
              <span>BTC</span>
              <span>BTC</span>
              <span>BTC</span>
              <span>BTC</span>
              <span>BTC</span>
            </div>
            
            {/* Chart area */}
            <div className="ml-8 h-full relative overflow-hidden">
              {/* Grid lines */}
              <div className="absolute inset-0">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="absolute left-0 right-0 border-t border-gray-700" style={{top: `${i * 14.3}%`}}></div>
                ))}
              </div>
              
              {/* Mock chart line */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 256">
                <path
                  d="M 0 180 Q 50 160 100 170 T 200 150 T 300 140 Q 350 135 400 130"
                  stroke="#f97316"
                  strokeWidth="3"
                  fill="none"
                  className="drop-shadow-lg"
                />
                <defs>
                  <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#f97316" stopOpacity="0.3"/>
                    <stop offset="100%" stopColor="#f97316" stopOpacity="0"/>
                  </linearGradient>
                </defs>
                <path
                  d="M 0 180 Q 50 160 100 170 T 200 150 T 300 140 Q 350 135 400 130 L 400 256 L 0 256 Z"
                  fill="url(#chartGradient)"
                />
              </svg>
            </div>
          </div>
          
          {/* X-axis */}
          <div className="ml-8 flex justify-between text-xs text-gray-400">
            <span>07.01</span>
            <span>07.04</span>
            <span>07.07</span>
            <span>07.10</span>
            <span>07.13</span>
            <span>07.16</span>
            <span>07.19</span>
            <span>07.22</span>
            <span>07.25</span>
            <span>07.28</span>
            <span>07.31</span>
          </div>
        </div>

        {/* Data Statistics */}
        <div className="bg-[#1a1a1a] rounded-2xl p-8">
          <h3 className="text-xl font-semibold mb-6">数据统计</h3>
          
          <div className="grid grid-cols-2 gap-x-8 gap-y-6">
            {/* Left Column */}
            <div className="space-y-6">
              {/* Total Library Assets */}
              <div>
                <div className="text-gray-400 text-sm mb-2">金库实时金额</div>
                <div className="text-3xl font-bold">10,650 BTC</div>
              </div>
              
              {/* Total Subscribed */}
              <div>
                <div className="text-gray-400 text-sm mb-2">总认购金额</div>
                <div className="text-3xl font-bold">10,000 BTC</div>
              </div>
              
              {/* Cumulative Calculated Returns */}
              <div>
                <div className="text-gray-400 text-sm mb-2">金库累计收益</div>
                <div className="text-3xl font-bold">650 BTC</div>
              </div>
            </div>
            
            {/* Right Column */}
            <div className="space-y-6">
              {/* Average Annual Return */}
              <div>
                <div className="text-gray-400 text-sm mb-2">平均年化收益率</div>
                <div className="text-3xl font-bold text-orange-500">6.5%</div>
              </div>
              
              {/* Participating Users */}
              <div>
                <div className="text-gray-400 text-sm mb-2">参与用户</div>
                <div className="text-3xl font-bold">15</div>
              </div>
              
              {/* Historical Collection Stats */}
              <div>
                <div className="text-gray-400 text-sm mb-3">我的历史收益金额</div>
                <button className="border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-6 py-2 rounded-lg text-sm transition-colors">
                  连接钱包
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}