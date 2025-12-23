export default function DeFiIntegrations() {
  // DeFi protocol logos (placeholder data)
  const protocols = {
    left: [
      { name: 'Uniswap', color: 'from-pink-500 to-purple-500' },
      { name: 'SushiSwap', color: 'from-blue-400 to-cyan-400' },
    ],
    center: [
      { name: 'Curve', color: 'from-yellow-400 to-orange-400' },
      { name: 'Balancer', color: 'from-gray-600 to-gray-800' },
      { name: 'Aave', color: 'from-purple-500 to-pink-500' },
    ],
    right: [
      { name: '1inch', color: 'from-red-500 to-orange-500' },
      { name: 'PancakeSwap', color: 'from-cyan-400 to-blue-500' },
    ],
  };

  return (
    <section className="w-full bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Text Content */}
          <div className="space-y-6">
            <h2 className="text-5xl font-bold">
              DeFi<br />
              integrations
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              VBTCfDeFi协议整合设计开始，提供属性自定义性能Uniswap、
              Balancer等主流DEX并支持vBTC交易和流动性挖矿。
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              您可通过部署vBTC资产，获取单一产量，同时保留流动性及分散化的优点，
              实现提供流动性与DeFi体系的无缝融合
            </p>
          </div>

          {/* Right - Protocol Grid */}
          <div className="relative">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl py-16 px-8">
              <div className="flex gap-16 items-center justify-center">
                {/* Left Column - 2 items */}
                <div className="flex flex-col gap-16">
                  {protocols.left.map((protocol, index) => (
                    <div
                      key={index}
                      className="aspect-square bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl flex items-center justify-center hover:scale-110 transition-transform cursor-pointer w-32 h-32"
                    >
                      <div className={`w-24 h-24 bg-gradient-to-br ${protocol.color} rounded-lg flex items-center justify-center`}>
                        <span className="text-sm font-bold text-white text-center px-2 uppercase">
                          {protocol.name}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Center Column - 3 items */}
                <div className="flex flex-col gap-16">
                  {protocols.center.map((protocol, index) => (
                    <div
                      key={index}
                      className="aspect-square bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl flex items-center justify-center hover:scale-110 transition-transform cursor-pointer w-32 h-32"
                    >
                      <div className={`w-24 h-24 bg-gradient-to-br ${protocol.color} rounded-lg flex items-center justify-center`}>
                        <span className="text-sm font-bold text-white text-center px-2 uppercase">
                          {protocol.name}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Right Column - 2 items */}
                <div className="flex flex-col gap-16">
                  {protocols.right.map((protocol, index) => (
                    <div
                      key={index}
                      className="aspect-square bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl flex items-center justify-center hover:scale-110 transition-transform cursor-pointer w-32 h-32"
                    >
                      <div className={`w-24 h-24 bg-gradient-to-br ${protocol.color} rounded-lg flex items-center justify-center`}>
                        <span className="text-sm font-bold text-white text-center px-2 uppercase">
                          {protocol.name}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
