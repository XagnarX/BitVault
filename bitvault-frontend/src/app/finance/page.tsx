'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Image from 'next/image';

export default function FinancePage() {
  const [stage, setStage] = useState(1); // 1: sections 1-2, 2: sections 3-4

  return (
    <div className="min-h-screen bg-black">
      <Header />

      {/* Hero Section */}
      <section className="w-full bg-black text-white py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-6xl font-bold mb-6">What is RWA financing?</h1>
          <div className="text-gray-400 text-xl max-w-3xl mx-auto space-y-2">
            <p>BitVault旨在帮助算力提供方通过BitVault协议盘活存量资产</p>
            <p>将实体算力未来收益权进行结构性RWA代币融资</p>
            <p>根据市场折现率转化为即时的现货BTC，提升市场竞争力</p>
            <p>协议内置严格风险管理，确保安全</p>
          </div>
        </div>
      </section>

      {/* Section 1: 什么是算力RWA融资？ */}
      <section className="w-full bg-black text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left - Text */}
            <div className="space-y-6">
              <h2 className="text-5xl font-bold">
                什么是算力RWA融资？
              </h2>
              <div className="text-gray-400 text-lg leading-relaxed space-y-4">
                <p>
                  RWA（现实世界资产）融资指将实体算力资产（如BTC矿机）通过区块链代币化，进行折现融资。BitVault的解决方案让算力提供方折价出售未来收益权，获得现货BTC，用于扩展业务或现金流管理。
                </p>
                <div className="mt-6 space-y-3">
                  <div className="flex items-start">
                    <span className="text-orange-500 font-bold mr-3">•</span>
                    <div>
                      <p className="text-white font-semibold">核心价值​：</p>
                      <p className="text-sm mt-1">解决算力资产闲置问题，折价率基于风险模型，通常为收益的60-70%。</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Image */}
            <div className="relative overflow-hidden rounded-2xl aspect-video bg-gray-900">
              <Image
                src="/images/finance_01.jpg"
                alt="什么是算力RWA融资"
                fill
                className="object-cover object-center"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: 如何参与？ (Reversed) */}
      <section className="w-full bg-black text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left - Image */}
            <div className="relative overflow-hidden rounded-2xl aspect-video bg-gray-900">
              <Image
                src="/images/finance_02.jpg"
                alt="如何参与"
                fill
                className="object-cover object-center"
              />
            </div>

            {/* Right - Text */}
            <div className="space-y-6">
              <h2 className="text-5xl font-bold">如何参与？</h2>
              <div className="text-gray-400 text-lg leading-relaxed space-y-4">
                <div className="space-y-4">
                  <div className="flex items-start">
                    <span className="text-orange-500 font-bold mr-3 mt-1">1.</span>
                    <div>
                      <p className="text-white font-semibold mb-1">资产评估​：</p>
                      <p className="text-sm">作为算力提供方，在BitVault协议注册矿机算力。协议评估未来算力收益潜力和风险，并在线下审核实际算力情况。</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-orange-500 font-bold mr-3 mt-1">2.</span>
                    <div>
                      <p className="text-white font-semibold mb-1">生成收益权代币​：</p>
                      <p className="text-sm">协议基于评估发行RWA代币rVBTC，代表未来算力收益权。</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-orange-500 font-bold mr-3 mt-1">3.</span>
                    <div>
                      <p className="text-white font-semibold mb-1">折现融资​：</p>
                      <p className="text-sm">通过RWA代币rVBTC进行融资，立即获得现货BTC。折价率综合考虑风险因素。</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-orange-500 font-bold mr-3 mt-1">4.</span>
                    <div>
                      <p className="text-white font-semibold mb-1">保险staking要求​：</p>
                      <p className="text-sm">算力提供方需将融资资金的10%-15%买入VBTC代币，作为保险staking在BitVault链上。这作为收取融资的许可证及损失抵押品，增强系统信任。</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-orange-500 font-bold mr-3 mt-1">5.</span>
                    <div>
                      <p className="text-white font-semibold mb-1">收益分配​：</p>
                      <p className="text-sm">未来算力收益将自动通过智能合约分配给代币持有者，您无需干预。</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: 有哪些好处？ */}
      {stage >= 2 && (
        <section className="w-full bg-black text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left - Text */}
            <div className="space-y-6">
              <h2 className="text-5xl font-bold">有哪些好处？</h2>
              <div className="text-gray-400 text-lg leading-relaxed space-y-4">
                <div className="space-y-4">
                  <div className="flex items-start">
                    <span className="text-orange-500 font-bold mr-3">•</span>
                    <div>
                      <p className="text-white font-semibold mb-1">即时流动性​：</p>
                      <p className="text-sm">获得现货BTC，用于升级矿机、降低债务或新投资，提升矿场竞争力。</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-orange-500 font-bold mr-3">•</span>
                    <div>
                      <p className="text-white font-semibold mb-1">风险管理内置​：</p>
                      <p className="text-sm">保险Staking机制降低违约风险。</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-orange-500 font-bold mr-3">•</span>
                    <div>
                      <p className="text-white font-semibold mb-1">市场拓展​：</p>
                      <p className="text-sm">接入BitVault生态，吸引更多投资者，提高算力资产利用率。</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Image */}
            <div className="relative overflow-hidden rounded-2xl aspect-video bg-gray-900">
              <Image
                src="/images/finance_03.jpg"
                alt="有哪些好处"
                fill
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Section 4: 协议经济模型与VBTC应用 (Reversed) */}
      {stage >= 2 && (
        <section className="w-full bg-black text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left - Image */}
            <div className="relative overflow-hidden rounded-2xl aspect-video bg-gray-900">
              <Image
                src="/images/finance_04.jpg"
                alt="协议经济模型与VBTC应用"
                fill
                className="object-cover object-center"
              />
            </div>

            {/* Right - Text */}
            <div className="space-y-6">
              <h2 className="text-5xl font-bold">
                协议经济模型<br />
                与VBTC应用
              </h2>
              <div className="text-gray-400 text-lg leading-relaxed space-y-4">
                <p>
                  BitVault协议将每年年收入2%-10%用于回购VBTC代币或与持有者分红，创造价值循环：
                </p>
                <div className="space-y-4 mt-6">
                  <div>
                    <p className="text-white font-semibold mb-3">VBTC质押好处​：</p>
                    <div className="space-y-3 ml-4">
                      <div className="flex items-start">
                        <span className="text-orange-500 font-bold mr-3">•</span>
                        <div>
                          <p className="text-white font-semibold mb-1">治理参与​：</p>
                          <p className="text-sm">VBTC质押参与协议DAO治理，质押时间越长，投票权越高。</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <span className="text-orange-500 font-bold mr-3">•</span>
                        <div>
                          <p className="text-white font-semibold mb-1">收益提升​：</p>
                          <p className="text-sm">质押时间越长，质押收益率和利润分红份额越高。</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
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
                <h2 className="text-5xl font-bold mb-4 text-white">有哪些好处？</h2>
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
                <h2 className="text-5xl font-bold mb-4 text-white">Let's Start Financing</h2>
                <Link href="/rwa-finance">
                  <button className="bg-white hover:bg-gray-100 text-orange-600 px-16 py-5 rounded-xl font-bold text-xl transition-colors shadow-2xl">
                    RWA Financing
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
