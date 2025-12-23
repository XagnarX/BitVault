export default function VBTCStats() {
  return (
    <section className="w-full bg-black text-white py-8 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Main Card with Background */}
        <div className="bg-[#1a1a1a] rounded-2xl p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">vBTC 统计数据</h2>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors">
            <span>🔗</span>
            在 Ethereum 上查看
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-black rounded-xl p-6">
            <div className="text-gray-400 text-sm mb-2">APR</div>
            <div className="text-3xl font-bold text-orange-500">6.5%</div>
          </div>
          
          <div className="bg-black rounded-xl p-6">
            <div className="text-gray-400 text-sm mb-2">vBTC的总认购量</div>
            <div className="text-3xl font-bold">500 BTC</div>
          </div>
          
          <div className="bg-black rounded-xl p-6">
            <div className="text-gray-400 text-sm mb-2">质押持有者</div>
            <div className="text-3xl font-bold">15831</div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-black rounded-xl p-6">
            <div className="text-gray-400 text-sm mb-2">vBTC的价格</div>
            <div className="text-3xl font-bold">$31076721.9</div>
          </div>
          
          <div className="bg-black rounded-xl p-6 relative">
            <div className="text-gray-400 text-sm mb-2">我的vBTC</div>
            <div className="text-3xl font-bold">-- vBTC</div>
            
            <button className="absolute top-4 right-4 bg-orange-500 hover:bg-orange-600 text-black px-3 py-1 rounded text-sm font-semibold transition-colors">
              历史明细
            </button>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}