'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Image from 'next/image';

export default function StakePage() {
  const [stage, setStage] = useState(1); // 1: sections 1-2, 2: sections 3-4, 3: section 5

  return (
    <div className="min-h-screen bg-black">
      <Header />

      {/* Hero Section */}
      <section className="w-full bg-black text-white py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-6xl font-bold mb-6">What is BTC Staking?</h1>
          <div className="text-gray-400 text-xl max-w-3xl mx-auto space-y-2">
            <p>BitVault旨在帮助BTC持有者通过BitVault协议将闲置BTC转化为生息资产</p>
            <p>赚取稳定收益，过程简单、安全、灵活</p>
          </div>
        </div>
      </section>

      {/* Section 1: 什么是BTC流动性质押？ */}
      <section className="w-full bg-black text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left - Text */}
            <div className="space-y-6">
              <h2 className="text-5xl font-bold">
                什么是BTC流动性质押？
              </h2>
              <div className="text-gray-400 text-lg leading-relaxed space-y-4">
                <p>
                  流动性质押是赚取BTC奖励的最便捷方式。通过BitVault，您无需运行矿机或节点，只需质押BTC即可获得VBTC代币，获取累积复利利息。您所持有的VBTC数量随时间增长，简化了传统质押的复杂性。
                </p>
                <p>
                  用户在获取VBTC后（包括在官方协议中质押mint获取及二级市场交易获取），设有1年提现锁仓期（从VBTC正式到账完成时间起计），这有助于减少短期波动，提升长期收益稳定性。
                </p>
              </div>
            </div>

            {/* Right - Image */}
            <div className="relative overflow-hidden rounded-2xl aspect-video bg-gray-900">
              <Image
                src="/images/stake_01.jpg"
                alt="BTC流动性质押"
                fill
                className="object-cover object-center"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: VBTC代币如何工作？ (Reversed) */}
      <section className="w-full bg-black text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left - Image */}
            <div className="relative overflow-hidden rounded-2xl aspect-video bg-gray-900">
              <Image
                src="/images/stake_02.jpg"
                alt="VBTC代币如何工作"
                fill
                className="object-cover object-center"
              />
            </div>

            {/* Right - Text */}
            <div className="space-y-6">
              <h2 className="text-5xl font-bold">
                VBTC代币如何工作？
              </h2>
              <div className="text-gray-400 text-lg leading-relaxed space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start">
                    <span className="text-orange-500 font-bold mr-3">1.</span>
                    <p><span className="text-white font-semibold">质押BTC​：</span>在BitVault平台连接钱包，质押任意数量的BTC（最低0.01BTC）。协议自动将您的BTC匹配到底层算力资产。</p>
                  </div>
                  <div className="flex items-start">
                    <span className="text-orange-500 font-bold mr-3">2.</span>
                    <p><span className="text-white font-semibold">获得VBTC​：</span>作为交换，您立即收到VBTC代币，该代币代表在本协议内质押的BTC及未来收益。VBTC每日累积复利利息，派息方式为每日代币余额增加，可通过协议实时查看。该代币在用户质押期结束后可在协议内1:1兑换提现BTC现货。</p>
                  </div>
                  <div className="flex items-start">
                    <span className="text-orange-500 font-bold mr-3">3.</span>
                    <p><span className="text-white font-semibold">锁仓期&赎回说明：</span>无论您是通过质押 BTC 获得，还是从市场购买，VBTC 都有 1 年锁仓期。在此期间，它无法被兑换回 BTC。例如：您在 2026.01.01 质押获取的 VBTC，在 2027.01.01 之后即可申请赎回。赎回时需要排队。系统会优先处理持有时间更长、持仓数量更大的用户。我们会按这个公平的规则依次发放BTC。</p>
                  </div>
                  <div className="flex items-start">
                    <span className="text-orange-500 font-bold mr-3">4.</span>
                    <p><span className="text-white font-semibold">使用VBTC​：</span>锁仓期内，VBTC可用于DeFi场景（如借贷、流动性提供），最大化资产利用率。</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: 我能赚多少钱？ */}
      {stage >= 2 && (
        <section className="w-full bg-black text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left - Text */}
            <div className="space-y-6">
              <h2 className="text-5xl font-bold">
                我能赚多少钱？
              </h2>
              <div className="text-gray-400 text-lg leading-relaxed space-y-4">
                <p>
                  BitVault收益来源于BTC算力挖矿的稳定回报，提供竞争性年化收益率。
                </p>
                <div className="space-y-3 mt-6">
                  <div className="flex items-start">
                    <span className="text-orange-500 font-bold mr-3 mt-1">•</span>
                    <div>
                      <p className="text-white font-semibold">挖矿基础收益：</p>
                      <p className="text-sm mt-1">平均年化收益率3%-6%，来自BTC网络挖矿产出</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-orange-500 font-bold mr-3 mt-1">•</span>
                    <div>
                      <p className="text-white font-semibold">折价空间收益：</p>
                      <p className="text-sm mt-1">参与算力未来收益的折价分配</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-orange-500 font-bold mr-3 mt-1">•</span>
                    <div>
                      <p className="text-white font-semibold">DeFi增值收益：</p>
                      <p className="text-sm mt-1">VBTC可用于借贷、流动性挖矿，赚取额外利息</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-orange-500 font-bold mr-3 mt-1">•</span>
                    <div>
                      <p className="text-white font-semibold">复利累积：</p>
                      <p className="text-sm mt-1">收益自动复投，VBTC价值长期增长</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-orange-500 font-bold mr-3 mt-1">•</span>
                    <div>
                      <p className="text-white font-semibold">协议分红：</p>
                      <p className="text-sm mt-1">BitVault将年收入2%-10%用于回购VBTC或分红</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Image */}
            <div className="relative overflow-hidden rounded-2xl aspect-video bg-gray-900">
              <Image
                src="/images/stake_03.jpg"
                alt="我能赚多少钱"
                fill
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Section 4: 有哪些风险？如何管理？ (Reversed) */}
      {stage >= 2 && (
        <section className="w-full bg-black text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left - Image */}
            <div className="relative overflow-hidden rounded-2xl aspect-video bg-gray-900">
              <Image
                src="/images/stake_04.jpg"
                alt="有哪些风险如何管理"
                fill
                className="object-cover object-center"
              />
            </div>

            {/* Right - Text */}
            <div className="space-y-6">
              <h2 className="text-5xl font-bold">
                有哪些风险？如何管理？
              </h2>
              <div className="text-gray-400 text-lg leading-relaxed space-y-4">
                <p className="text-white font-semibold">
                  BitVault采用多重风险管理模型，保障用户资产安全：
                </p>

                <div className="space-y-5">
                  {/* Risk 1 */}
                  <div className="bg-black/30 rounded-lg p-4 border border-gray-800">
                    <h3 className="text-white font-bold mb-2 flex items-start">
                      <span className="text-orange-500 mr-2">①</span>
                      算力提供方收到现货后的履约风险
                    </h3>
                    <div className="ml-6 space-y-2">
                      <p className="text-sm">
                        <span className="text-white font-semibold">风险描述：</span>算力提供方在获得现货BTC融资后，可能因操作不当或恶意行为减少产量、拖欠电费或维护费，影响收益分配。
                      </p>
                      <div className="text-sm">
                        <p className="text-white font-semibold mb-1">管理措施：</p>
                        <ul className="space-y-1 ml-4">
                          <li>• 委托专业管理：通过委托矿场对矿机进行统一运营，消除减产、电费和维护风险。</li>
                          <li>• 保险抵押机制：算力提供方需将部分收入用于买入VBTC并质押，作为风险抵押品。</li>
                          <li>• 资产担保：算力提供方以矿机作为担保资产；若现金流不足，协议将以矿机偿付损失。</li>
                          <li>• 合作方筛选：对高风险对手方不予合作，可控风险通过动态折价率对冲。</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Risk 2 */}
                  <div className="bg-black/30 rounded-lg p-4 border border-gray-800">
                    <h3 className="text-white font-bold mb-2 flex items-start">
                      <span className="text-orange-500 mr-2">②</span>
                      矿机产出的波动风险
                    </h3>
                    <div className="ml-6 space-y-2">
                      <p className="text-sm">
                        <span className="text-white font-semibold">风险描述：</span>单个矿机产出可能因硬件故障、网络难度变化或概率问题而波动，导致收益不稳定。
                      </p>
                      <div className="text-sm">
                        <p className="text-white font-semibold mb-1">管理措施：</p>
                        <ul className="space-y-1 ml-4">
                          <li>• 收益平均分配：通过委托矿场将多个矿机收益集中分配，平滑单点波动。</li>
                          <li>• 统计模型优化：将产出波动打包入折价率计算，使用历史数据模型降低不确定性。</li>
                          <li>• 7×24小时矿池维护服务：BitVault建立了全天候矿池运维体系，通过智能监控系统实时追踪算力波动情况。当检测到矿机运行异常或算力波动时，我们的技术团队将在第一时间启动应急响应机制。发现问题后立即通知合作委托矿场，技术人员1小时内到场处理。</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Risk 3 */}
                  <div className="bg-black/30 rounded-lg p-4 border border-gray-800">
                    <h3 className="text-white font-bold mb-2 flex items-start">
                      <span className="text-orange-500 mr-2">③</span>
                      BTC价格波动风险
                    </h3>
                    <div className="ml-6 space-y-2">
                      <p className="text-sm">
                        <span className="text-white font-semibold">风险描述：</span>BTC市场价格剧烈波动可能影响资产估值和用户心理。
                      </p>
                      <div className="text-sm">
                        <p className="text-white font-semibold mb-1">管理措施：</p>
                        <ul className="space-y-1 ml-4">
                          <li>• 币本位结算：全部交易与合作以BTC本位进行，价格波动不影响底层资产本质，仅通过折价率动态反映。</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Risk 4 */}
                  <div className="bg-black/30 rounded-lg p-4 border border-gray-800">
                    <h3 className="text-white font-bold mb-2 flex items-start">
                      <span className="text-orange-500 mr-2">④</span>
                      用户挤兑风险
                    </h3>
                    <div className="ml-6 space-y-2">
                      <p className="text-sm">
                        <span className="text-white font-semibold">风险描述：</span>大量用户同时提现可能导致流动性短缺，引发系统危机。
                      </p>
                      <div className="text-sm">
                        <p className="text-white font-semibold mb-1">管理措施：</p>
                        <ul className="space-y-1 ml-4">
                          <li>• 锁仓期设计：VBTC设1年提现锁仓期（自质押或交易日起计算），减少短期挤兑可能。</li>
                          <li>• 二级市场流动性：与合作方建立VBTC/BTC交易市场，为用户提供流动性出口。</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Risk 5 */}
                  <div className="bg-black/30 rounded-lg p-4 border border-gray-800">
                    <h3 className="text-white font-bold mb-2 flex items-start">
                      <span className="text-orange-500 mr-2">⑤</span>
                      折现率设计风险
                    </h3>
                    <div className="ml-6 space-y-2">
                      <p className="text-sm">
                        <span className="text-white font-semibold">风险描述：</span>折现率计算不准确可能导致融资不公或协议损失。
                      </p>
                      <div className="text-sm">
                        <p className="text-white font-semibold mb-1">管理措施：</p>
                        <ul className="space-y-1 ml-4">
                          <li>• 成熟风险评估：借鉴传统金融市场模型，结合矿场现金流特性，以BTC本位进行动态折现率调整。</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Other Risks */}
                  <div className="mt-6 pt-4 border-t border-gray-700">
                    <h3 className="text-white font-bold mb-3">其他关键风险</h3>
                    <ul className="space-y-2 text-sm ml-4">
                      <li>• <span className="text-white font-semibold">流动性风险：</span>VBTC价值可能因市场供需波动，但通过锁仓期和深度流动性池缓解。</li>
                      <li>• <span className="text-white font-semibold">锁仓期风险：</span>1年锁仓期内无法直接兑换BTC，但VBTC可二级市场交易，平衡流动性需求。</li>
                      <li>• <span className="text-white font-semibold">税务风险：</span>各辖区对BTC收益课税规则不同，建议用户咨询专业税务顾问。</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Section 5: 我可以用VBTC做什么？ */}
      {stage >= 3 && (
        <section className="w-full bg-black text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left - Text */}
            <div className="space-y-6">
              <h2 className="text-5xl font-bold">
                我可以用VBTC做什么？
              </h2>
              <div className="text-gray-400 text-lg leading-relaxed space-y-4">
                <p>
                  VBTC是多功能代币，锁仓期内可灵活使用：
                </p>
                <div className="space-y-3 mt-6">
                  <div className="flex items-start">
                    <span className="text-orange-500 font-bold mr-3 mt-1">•</span>
                    <div>
                      <p className="text-white font-semibold">贷款抵押：</p>
                      <p className="text-sm mt-1">将VBTC作为抵押品，借入稳定币，解锁价值。</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-orange-500 font-bold mr-3 mt-1">•</span>
                    <div>
                      <p className="text-white font-semibold">提供流动性：</p>
                      <p className="text-sm mt-1">在Uniswap或Balancer等DEX为VBTC池提供流动性，赚取费用。</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-orange-500 font-bold mr-3 mt-1">•</span>
                    <div>
                      <p className="text-white font-semibold">交易：</p>
                      <p className="text-sm mt-1">在二级市场交易VBTC，兑换为其他资产，但注意提现锁仓期从交易时间重新计算。</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-orange-500 font-bold mr-3 mt-1">•</span>
                    <div>
                      <p className="text-white font-semibold">参与治理：</p>
                      <p className="text-sm mt-1">质押VBTC参与BitVault DAO，投票权随质押时间增长。</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Image */}
            <div className="relative overflow-hidden rounded-2xl aspect-video bg-gray-900">
              <Image
                src="/images/stake_05.png"
                alt="我可以用VBTC做什么"
                fill
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>
      )}

      {/* CTA Section */}
      <section className="w-full bg-black text-white py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl p-16 text-center">
            {stage === 1 && (
              <>
                <h2 className="text-5xl font-bold mb-4 text-white">我能赚多少钱？</h2>
                <button
                  onClick={() => setStage(2)}
                  className="bg-white hover:bg-gray-100 text-orange-600 px-16 py-5 rounded-xl font-bold text-xl transition-colors shadow-2xl"
                >
                  Learn more
                </button>
              </>
            )}
            {stage === 2 && (
              <>
                <h2 className="text-5xl font-bold mb-4 text-white">我可以用VBTC做什么？</h2>
                <button
                  onClick={() => setStage(3)}
                  className="bg-white hover:bg-gray-100 text-orange-600 px-16 py-5 rounded-xl font-bold text-xl transition-colors shadow-2xl"
                >
                  Learn more
                </button>
              </>
            )}
            {stage === 3 && (
              <>
                <h2 className="text-5xl font-bold mb-4 text-white">Let's Start Staking</h2>
                <Link href="/stake-action">
                  <button className="bg-white hover:bg-gray-100 text-orange-600 px-16 py-5 rounded-xl font-bold text-xl transition-colors shadow-2xl">
                    Stake & Earn
                  </button>
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
