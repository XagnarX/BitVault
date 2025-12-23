'use client';

import { useState } from 'react';

export default function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([0]); // Default first item open

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const faqItems = [
    {
      question: "What is BitVault?",
      answer: "BitVault is an innovative financial infrastructure for the Bitcoin ecosystem, transforming future mining rewards into securitized and liquid assets. It enables users to stake BTC and receive vBTC to capture both mining dividends and DeFi yields, while empowering hashrate providers to efficiently monetize future revenues and enhance liquidity—advancing Bitcoin from a store of value to a generator of value."
    },
    {
      question: "How does BitVault work?",
      answer: "BitVault creates a dual-loop of capital and returns by enabling users to stake BTC in exchange for vBTC and dividend rewards, while allowing miners to monetize future hashrate revenues through discounted financing. Supported by vBTC (a liquidity certificate) and VB (a governance and insurance token), it establishes a comprehensive yield-bearing and derivative financial ecosystem on BTC Layer2."
    },
    {
      question: "What is vBTC?",
      answer: "vBTC is an interest-bearing certificate of BTC. It not only represents staked BTC on a 1:1 basis but also continuously reflects and distributes mining rewards, while providing liquidity within DeFi scenarios."
    }
  ];

  return (
    <section className="w-full bg-black text-white py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">FAQ</h2>
        
        <div className="space-y-4">
          {faqItems.map((item, index) => (
            <div 
              key={index} 
              className="bg-[#1a1a1a] rounded-xl overflow-hidden transition-all duration-300"
            >
              {/* Question Header */}
              <button
                onClick={() => toggleItem(index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-[#2a2a2a] transition-colors"
              >
                <h3 className="text-lg font-semibold pr-4">{item.question}</h3>
                <div className={`transform transition-transform duration-300 ${
                  openItems.includes(index) ? 'rotate-180' : ''
                }`}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path 
                      d="M6 9L12 15L18 9" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </button>
              
              {/* Answer Content */}
              <div className={`overflow-hidden transition-all duration-300 ${
                openItems.includes(index) 
                  ? 'max-h-96 opacity-100' 
                  : 'max-h-0 opacity-0'
              }`}>
                <div className="px-6 pb-6">
                  <div className="border-t border-gray-700 pt-4">
                    <p className="text-gray-300 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="mt-12 bg-[#1a1a1a] rounded-xl p-8 text-center">
          <h3 className="text-xl font-semibold mb-4">还有其他问题？</h3>
          <p className="text-gray-400 mb-6">
            如果您有任何其他疑问，请随时联系我们的客服团队
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-orange-500 hover:bg-orange-600 text-black px-6 py-3 rounded-lg font-semibold transition-colors">
              联系客服
            </button>
            <button className="border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-black px-6 py-3 rounded-lg font-semibold transition-colors">
              查看帮助文档
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}