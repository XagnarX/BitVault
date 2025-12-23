import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="w-full bg-black text-white py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Content */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-4">
            <h1 className="text-4xl lg:text-5xl font-bold">BitVault</h1>
            <p className="text-gray-400 text-lg">
              Turn 21 Million Bitcoins into Interest-Earning Assets
            </p>
          </div>

          <div className="space-y-2">
            <div className="text-3xl font-bold flex items-baseline gap-4">
              <span className="text-gray-400">多链vBTC</span>
              <span className="text-white">TVL</span>
              <span className="text-orange-500">1,923,721 BTC</span>
            </div>
            <div className="text-3xl font-bold flex items-baseline gap-4">
              <span className="text-white ml-38">APR</span>
              <span className="text-orange-500">6.5%</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/subscribe">
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-md font-bold text-base transition-colors">
                立即认购
              </button>
            </Link>
          </div>
        </div>

        {/* Right Content - Video/Image Placeholder */}
        <div className="lg:col-span-5 relative">
          <div className="aspect-video bg-gray-800 rounded-2xl overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-transparent"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-white rounded-full mx-auto flex items-center justify-center">
                  <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                    <div className="w-6 h-6 bg-white rounded"></div>
                  </div>
                </div>
                <div className="text-4xl font-bold text-white">BitVault</div>
              </div>
            </div>
            <div className="absolute inset-0 bg-[url('/api/placeholder/600/400')] bg-cover bg-center opacity-30"></div>
          </div>
        </div>
      </div>
    </section>
  );
}