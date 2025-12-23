export default function EconomicSystem() {
  return (
    <section className="w-full bg-black text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-12">经济系统</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Pie Chart */}
          <div className="relative flex items-center justify-center">
            <div className="relative w-96 h-96">
              {/* SVG Pie Chart */}
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
                {/* Background Circle */}
                <circle cx="100" cy="100" r="90" fill="none" stroke="#2a2a2a" strokeWidth="2"/>
                
                {/* Pie Segments */}
                {/* Mining Rewards - 40% */}
                <path d="M 100 10 A 90 90 0 0 1 163.6 136.4 L 100 100 Z" 
                      fill="#f97316" className="hover:opacity-80 transition-opacity"/>
                
                {/* Staking Rewards - 25% */}
                <path d="M 163.6 136.4 A 90 90 0 0 1 100 190 L 100 100 Z" 
                      fill="#fb923c" className="hover:opacity-80 transition-opacity"/>
                
                {/* DeFi Protocols - 20% */}
                <path d="M 100 190 A 90 90 0 0 1 36.4 136.4 L 100 100 Z" 
                      fill="#fdba74" className="hover:opacity-80 transition-opacity"/>
                
                {/* Trading Revenue - 10% */}
                <path d="M 36.4 136.4 A 90 90 0 0 1 36.4 63.6 L 100 100 Z" 
                      fill="#fed7aa" className="hover:opacity-80 transition-opacity"/>
                
                {/* Reserve Fund - 5% */}
                <path d="M 36.4 63.6 A 90 90 0 0 1 100 10 L 100 100 Z" 
                      fill="#ffedd5" className="hover:opacity-80 transition-opacity"/>
              </svg>
              
              {/* Center Label */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-500">总收益</div>
                  <div className="text-lg text-gray-300">Distribution</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Legend and Details */}
          <div className="space-y-6">
            <div className="bg-[#1a1a1a] rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-4 text-orange-500">收益构成明细</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-orange-500 rounded"></div>
                    <span className="text-gray-300">挖矿奖励</span>
                  </div>
                  <div className="text-white font-semibold">40%</div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-orange-400 rounded"></div>
                    <span className="text-gray-300">质押收益</span>
                  </div>
                  <div className="text-white font-semibold">25%</div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-orange-300 rounded"></div>
                    <span className="text-gray-300">DeFi协议</span>
                  </div>
                  <div className="text-white font-semibold">20%</div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-orange-200 rounded"></div>
                    <span className="text-gray-300">交易收入</span>
                  </div>
                  <div className="text-white font-semibold">10%</div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-orange-100 rounded"></div>
                    <span className="text-gray-300">风险准备金</span>
                  </div>
                  <div className="text-white font-semibold">5%</div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-[#1a1a1a] rounded-lg p-4">
                <div className="text-orange-500 font-semibold mb-2">挖矿奖励 - 40%</div>
                <div className="text-gray-300 text-sm">
                  通过参与比特币网络挖矿获得的基础收益，
                  包括区块奖励和交易手续费分成。
                </div>
              </div>
              
              <div className="bg-[#1a1a1a] rounded-lg p-4">
                <div className="text-orange-500 font-semibold mb-2">质押收益 - 25%</div>
                <div className="text-gray-300 text-sm">
                  将BTC质押到各种协议中获得的收益，
                  包括借贷协议和流动性挖矿奖励。
                </div>
              </div>
              
              <div className="bg-[#1a1a1a] rounded-lg p-4">
                <div className="text-orange-500 font-semibold mb-2">DeFi协议 - 20%</div>
                <div className="text-gray-300 text-sm">
                  通过参与各种DeFi协议获得的复合收益，
                  包括流动性提供和协议治理奖励。
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}