export default function AboutHero() {
  return (
    <section className="w-full bg-black text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Page Title */}
        <div className="mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">关于 BitVault</h1>
        </div>

        {/* About Info Grid */}
        <div className="bg-[#1a1a1a] rounded-2xl p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Categories */}
            <div className="space-y-6">
              <div>
                <h3 className="text-orange-500 text-lg font-semibold mb-2">项目背景</h3>
                <p className="text-gray-300 text-sm">比特币作为数字黄金，具备长期价值存储属性</p>
              </div>
              
              <div>
                <h3 className="text-orange-500 text-lg font-semibold mb-2">产品定位</h3>
                <p className="text-gray-300 text-sm">专业的比特币理财平台，提供安全稳健的收益方案</p>
              </div>
              
              <div>
                <h3 className="text-orange-500 text-lg font-semibold mb-2">核心优势</h3>
                <p className="text-gray-300 text-sm">透明化运营，专业风控，多重安全保障</p>
              </div>
              
              <div>
                <h3 className="text-orange-500 text-lg font-semibold mb-2">技术架构</h3>
                <p className="text-gray-300 text-sm">基于区块链技术的去中心化金融基础设施</p>
              </div>
            </div>

            {/* Middle Column - Details */}
            <div className="space-y-6">
              <div>
                <div className="text-gray-400 text-sm mb-1">BTC Market</div>
                <div className="text-white font-semibold">$67,432.21</div>
                <div className="text-green-400 text-xs">+2.34%</div>
              </div>
              
              <div>
                <div className="text-gray-400 text-sm mb-1">Total Value Locked</div>
                <div className="text-white font-semibold">1,923,721 BTC</div>
                <div className="text-orange-500 text-xs">实时更新</div>
              </div>
              
              <div>
                <div className="text-gray-400 text-sm mb-1">用户收益率</div>
                <div className="text-white font-semibold">年化 6.5%</div>
                <div className="text-orange-500 text-xs">历史平均</div>
              </div>
              
              <div>
                <div className="text-gray-400 text-sm mb-1">安全保障</div>
                <div className="text-white font-semibold">多重签名</div>
                <div className="text-green-400 text-xs">冷钱包存储</div>
              </div>
            </div>

            {/* Right Column - Key Features */}
            <div className="bg-orange-500 rounded-lg p-6">
              <h3 className="text-black font-bold text-lg mb-4">核心特性</h3>
              <div className="space-y-3">
                <div className="text-black text-sm">
                  • 专业级风险控制系统
                </div>
                <div className="text-black text-sm">
                  • 透明化资产管理
                </div>
                <div className="text-black text-sm">
                  • 7×24小时安全监控
                </div>
                <div className="text-black text-sm">
                  • 去中心化技术架构
                </div>
                <div className="text-black text-sm">
                  • 机构级别安全标准
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}