'use client';

import { useState } from 'react';
import { useWallet } from '@/hooks/useWallet';

export default function SubscriptionForm() {
  const { account, isConnected, connectWallet } = useWallet();
  const [inputAmount, setInputAmount] = useState('0.0');
  const [selectedAmount, setSelectedAmount] = useState('');
  const [sliderValue, setSliderValue] = useState(0);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const APR = 6.5; // Annual Percentage Rate
  const MAX_AMOUNT = 25; // Maximum available BTC
  const MIN_AMOUNT = 0.001; // Minimum subscription amount
  const EXCHANGE_RATE = 1; // 1 BTC = 1 vBTC

  const quickAmounts = ['0.1', '0.5', '1.0', '5.0'];

  // Calculate vBTC amount and expected yield
  const calculateYield = (amount: number) => {
    const vBTCAmount = amount * EXCHANGE_RATE;
    const expectedYield = amount * (APR / 100);
    return { vBTCAmount, expectedYield };
  };

  const handleQuickSelect = (amount: string) => {
    setSelectedAmount(amount);
    setInputAmount(amount);
    const percentage = (parseFloat(amount) / MAX_AMOUNT) * 100;
    setSliderValue(percentage);
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const percentage = parseFloat(e.target.value);
    setSliderValue(percentage);
    const amount = ((percentage / 100) * MAX_AMOUNT).toFixed(3);
    setInputAmount(amount);
    setSelectedAmount('');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Allow only numbers and decimal point
    if (/^\d*\.?\d*$/.test(value)) {
      setInputAmount(value);
      const numValue = parseFloat(value) || 0;
      const percentage = (numValue / MAX_AMOUNT) * 100;
      setSliderValue(Math.min(percentage, 100));
      setSelectedAmount('');
    }
  };

  const handleMaxAmount = () => {
    setInputAmount(MAX_AMOUNT.toString());
    setSliderValue(100);
    setSelectedAmount('');
  };

  const handleSubscribe = () => {
    const amount = parseFloat(inputAmount) || 0;
    if (amount < MIN_AMOUNT) {
      alert(`最小认购金额为 ${MIN_AMOUNT} BTC`);
      return;
    }
    if (amount > MAX_AMOUNT) {
      alert(`超过最大可认购金额 ${MAX_AMOUNT} BTC`);
      return;
    }
    setShowConfirmModal(true);
  };

  const currentAmount = parseFloat(inputAmount) || 0;
  const { vBTCAmount, expectedYield } = calculateYield(currentAmount);

  return (
    <section className="w-full bg-black text-white py-8 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Main Subscription Card */}
        <div className="bg-[#1a1a1a] rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">本期 vBTC 认购</h2>
          
          {/* Progress Section */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-400">认购进度</span>
              <span className="text-2xl font-bold">68%</span>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-gray-700 rounded-full h-3 mb-4">
              <div className="bg-orange-500 h-3 rounded-full transition-all duration-500" style={{width: '68%'}}></div>
            </div>

            {/* Timeline and Note - Combined in black background */}
            <div className="bg-black rounded-lg p-4">
              <div className="text-sm text-gray-400 mb-3">
                认购时间: 2025.8.22 ~ 2025.8.31
              </div>
              
              <p className="text-gray-400 text-sm">
                注: 最小认购数额为手续费(0.001BTC), 最大单笔认购金额, 认购金额将根据用户认购交易时间的比特币设定。
              </p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-black rounded-lg p-6">
              <div className="text-gray-400 text-sm mb-2">认购总额</div>
              <div className="text-2xl font-bold">500 BTC</div>
            </div>
            <div className="bg-black rounded-lg p-6">
              <div className="text-gray-400 text-sm mb-2">剩余额度</div>
              <div className="text-2xl font-bold">156.231 BTC</div>
            </div>
            <div className="bg-black rounded-lg p-6">
              <div className="text-gray-400 text-sm mb-2">参与人数</div>
              <div className="text-2xl font-bold">15381</div>
            </div>
          </div>

          {/* Amount Input Section */}
          <div className="mb-6">
            <div className="text-gray-400 mb-3">可供认购</div>
            <div className="mb-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold">{currentAmount.toFixed(3)} BTC</span>
                <span className="text-white font-semibold">{MAX_AMOUNT} BTC</span>
              </div>
              {/* Interactive Slider */}
              <input
                type="range"
                min="0"
                max="100"
                step="0.1"
                value={sliderValue}
                onChange={handleSliderChange}
                className="w-full h-2 bg-gray-600 rounded-full appearance-none cursor-pointer
                  [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
                  [&::-webkit-slider-thumb]:bg-orange-500 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer
                  [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:bg-orange-500
                  [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #f97316 0%, #f97316 ${sliderValue}%, #4b5563 ${sliderValue}%, #4b5563 100%)`
                }}
              />
            </div>

            {/* vBTC Output */}
            <div className="flex justify-between items-center mb-6">
              <div>
                <div className="text-gray-400 text-sm">认购金额</div>
                <div className="text-xl font-bold">{vBTCAmount.toFixed(3)} vBTC +</div>
              </div>
              <div>
                <div className="text-gray-400 text-sm">vBTC APR</div>
                <div className="text-xl font-bold text-orange-500">{APR}%</div>
              </div>
            </div>
          </div>

          {/* Input Section */}
          <div className="mb-6">
            <div className="text-gray-400 mb-3">输入认购数量</div>
            <div className="flex gap-4 mb-4">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={inputAmount}
                  onChange={handleInputChange}
                  className="w-full bg-black border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-orange-500 focus:outline-none pr-24"
                  placeholder="输入BTC数量"
                />
                <button
                  onClick={handleMaxAmount}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-orange-500 hover:text-orange-400 text-sm font-semibold transition-colors"
                >
                  最大数量
                </button>
              </div>
              <button
                onClick={handleSubscribe}
                className="bg-orange-500 hover:bg-orange-600 text-black px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                认购
              </button>
            </div>
            <div className="text-gray-400 text-sm">起投金额 {MIN_AMOUNT} BTC</div>
          </div>

          {/* Summary */}
          <div className="border-t border-gray-700 pt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">您将收到</span>
              <span>{vBTCAmount.toFixed(3)} vBTC</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">汇率</span>
              <span>1 BTC = {EXCHANGE_RATE} vBTC</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">网络交易费</span>
              <span>~ $ 0.0</span>
            </div>
          </div>
        </div>

        {/* Confirmation Modal */}
        {showConfirmModal && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-4">
            <div className="bg-[#1a1a1a] rounded-2xl p-8 max-w-md w-full border border-gray-700">
              <h3 className="text-2xl font-bold mb-6">确认认购</h3>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between py-3 border-b border-gray-700">
                  <span className="text-gray-400">认购金额</span>
                  <span className="font-semibold">{currentAmount.toFixed(3)} BTC</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-700">
                  <span className="text-gray-400">将获得</span>
                  <span className="font-semibold text-orange-500">{vBTCAmount.toFixed(3)} vBTC</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-700">
                  <span className="text-gray-400">年化收益率</span>
                  <span className="font-semibold text-orange-500">{APR}%</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-700">
                  <span className="text-gray-400">预期年收益</span>
                  <span className="font-semibold">{expectedYield.toFixed(4)} BTC</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-gray-400">锁定期限</span>
                  <span className="font-semibold">1年 (至2026.9.1)</span>
                </div>
              </div>

              {/* Risk Warning */}
              <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4 mb-6">
                <div className="text-orange-500 font-semibold mb-2">⚠️ 风险提示</div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  数字资产投资存在市场风险,收益不保证。认购后资产将被锁定至到期日期,
                  期间无法赎回。请谨慎评估风险后再进行认购。
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={() => setShowConfirmModal(false)}
                  className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg font-semibold transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={async () => {
                    // Check if wallet is connected
                    if (!isConnected) {
                      setShowConfirmModal(false);
                      await connectWallet();
                      return;
                    }

                    // Execute subscription transaction
                    setIsProcessing(true);
                    try {
                      // TODO: Implement actual transaction logic here
                      // Example: Call smart contract method
                      console.log('Processing subscription:', {
                        account,
                        amount: currentAmount,
                        vBTCAmount,
                        expectedYield
                      });
                      
                      // Simulate transaction delay
                      await new Promise(resolve => setTimeout(resolve, 2000));
                      
                      alert(`认购成功！
金额: ${currentAmount.toFixed(3)} BTC
获得: ${vBTCAmount.toFixed(3)} vBTC`);
                      setShowConfirmModal(false);
                    } catch (error) {
                      console.error('Subscription error:', error);
                      alert(`认购失败: ${error instanceof Error ? error.message : '未知错误'}`);
                    } finally {
                      setIsProcessing(false);
                    }
                  }}
                  disabled={isProcessing}
                  className={`flex-1 bg-orange-500 hover:bg-orange-600 text-black py-3 rounded-lg font-semibold transition-colors ${
                    isProcessing ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  {isProcessing ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                      处理中...
                    </div>
                  ) : isConnected ? (
                    '确认认购'
                  ) : (
                    '连接钱包'
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}