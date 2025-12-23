export default function ProjectAdvantages() {
  return (
    <section className="w-full bg-black text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-12">项目优势</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Visual Circle */}
          <div className="relative">
            <div className="flex items-center justify-center">
              {/* Main Circle */}
              <div className="relative">
                <div className="w-80 h-80 rounded-full border-4 border-orange-500 flex items-center justify-center bg-gradient-to-br from-orange-500/20 to-transparent">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-orange-500 mb-2">项目</div>
                    <div className="text-4xl font-bold text-orange-500">优势</div>
                  </div>
                </div>
                
                {/* Advantage Points - Positioned around the circle */}
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
                  <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                </div>
                <div className="absolute top-8 -right-8">
                  <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                </div>
                <div className="absolute bottom-8 -right-8">
                  <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                </div>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2">
                  <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                </div>
                <div className="absolute bottom-8 -left-8">
                  <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                </div>
                <div className="absolute top-8 -left-8">
                  <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Advantage List */}
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-3 h-3 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-orange-500">
                  技术团队专业度领先业界
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  拥有多年区块链开发经验，曾参与多个知名DeFi项目的核心开发工作，
                  具备深厚的加密货币领域技术积累和丰富的项目实战经验。
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-3 h-3 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-orange-500">
                  智能合约经实战验证
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  核心智能合约代码经过顶级安全公司审计，并在测试网络中运行超过6个月，
                  处理了数万笔交易，证明了系统的稳定性和可靠性。
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-3 h-3 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-orange-500">
                  资产安全保障多重防护
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  采用多重签名钱包、冷热分离存储、实时风险监控等多层安全防护机制，
                  配合专业的安全运营团队，全方位保障用户资产安全。
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-3 h-3 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-orange-500">
                  收益策略持续优化升级
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  基于量化交易算法和DeFi协议组合，持续优化收益策略，
                  在控制风险的前提下为用户创造稳定的超额收益。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}