export default function SolutionFlow() {
  return (
    <section className="w-full bg-black text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-4">Solution: 解决方案概览</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Flow Chart */}
          <div className="relative">
            {/* Central Flow */}
            <div className="relative">
              {/* User Input */}
              <div className="absolute top-0 left-8">
                <div className="bg-gray-800 rounded-lg p-3 text-center">
                  <div className="text-gray-400 text-sm">用户输入</div>
                </div>
              </div>
              
              {/* Main Process Box */}
              <div className="mt-16 bg-orange-500 rounded-lg p-6 text-center">
                <div className="text-black font-bold text-lg">BitVault</div>
                <div className="text-black text-sm mt-1">核心处理系统</div>
                <div className="text-black text-xs mt-2">
                  智能合约 • 风险控制 • 收益分配
                </div>
              </div>
              
              {/* Output Branches */}
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="bg-gray-800 rounded-lg p-4">
                  <div className="text-orange-500 font-semibold">安全保障</div>
                  <div className="text-gray-300 text-sm mt-1">
                    多重签名验证<br/>
                    冷钱包存储<br/>
                    实时监控
                  </div>
                </div>
                <div className="bg-gray-800 rounded-lg p-4">
                  <div className="text-orange-500 font-semibold">收益优化</div>
                  <div className="text-gray-300 text-sm mt-1">
                    量化交易策略<br/>
                    DeFi协议组合<br/>
                    风险对冲
                  </div>
                </div>
              </div>

              {/* Connecting Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{zIndex: -1}}>
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="7" 
                   refX="0" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#f97316" />
                  </marker>
                </defs>
                
                {/* Arrow from input to main */}
                <line x1="120" y1="50" x2="150" y2="120" 
                      stroke="#f97316" strokeWidth="2" markerEnd="url(#arrowhead)" />
                
                {/* Arrows from main to outputs */}
                <line x1="120" y1="200" x2="80" y2="250" 
                      stroke="#f97316" strokeWidth="2" markerEnd="url(#arrowhead)" />
                <line x1="180" y1="200" x2="220" y2="250" 
                      stroke="#f97316" strokeWidth="2" markerEnd="url(#arrowhead)" />
              </svg>
            </div>
          </div>

          {/* Right Side - Features */}
          <div className="space-y-6">
            <div className="bg-[#1a1a1a] rounded-lg p-6">
              <div className="text-orange-500 font-semibold mb-3">
                🔒 安全架构设计
              </div>
              <div className="text-gray-300 text-sm leading-relaxed">
                采用分层安全架构，包括智能合约层、业务逻辑层、
                数据存储层的全方位安全防护，确保用户资产安全。
                所有关键操作都需要多重签名验证，防范内外部攻击。
              </div>
            </div>

            <div className="bg-[#1a1a1a] rounded-lg p-6">
              <div className="text-orange-500 font-semibold mb-3">
                ⚡ 高效处理机制
              </div>
              <div className="text-gray-300 text-sm leading-relaxed">
                基于区块链技术的去中心化处理机制，
                支持高并发交易处理，实现毫秒级响应。
                智能路由系统自动优化交易路径，降低Gas费用。
              </div>
            </div>

            <div className="bg-[#1a1a1a] rounded-lg p-6">
              <div className="text-orange-500 font-semibold mb-3">
                📊 智能风控系统
              </div>
              <div className="text-gray-300 text-sm leading-relaxed">
                实时监控市场波动，动态调整仓位配置。
                多维度风险评估模型，预防极端市场风险。
                自动止损机制保护用户本金安全。
              </div>
            </div>

            <div className="bg-[#1a1a1a] rounded-lg p-6">
              <div className="text-orange-500 font-semibold mb-3">
                🎯 收益最大化策略
              </div>
              <div className="text-gray-300 text-sm leading-relaxed">
                结合量化交易和DeFi协议的复合收益策略，
                在确保本金安全的前提下追求收益最大化。
                专业投研团队持续优化策略参数。
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}