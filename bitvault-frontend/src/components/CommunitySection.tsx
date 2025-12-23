import Link from 'next/link';

export default function CommunitySection() {
  return (
    <section className="w-full bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 rounded-3xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center p-12">
            {/* Left - Text Content */}
            <div className="space-y-6">
              <h2 className="text-5xl font-bold leading-tight">
                Join the<br />
                community<br />
                today
              </h2>
              <p className="text-gray-400 text-lg">
                Can't find the answer to a specific question?
                Join our friendly WhatsApp community for personalized support and connect with other users!
              </p>

              <Link href="https://t.me/bitvault" target="_blank">
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-lg font-semibold text-lg transition-colors mt-4">
                  Join the Telegram
                </button>
              </Link>
            </div>

            {/* Right - Illustration */}
            <div className="relative">
              <div className="relative h-96 flex items-center justify-center">
                {/* Rocket Illustration (simplified) */}
                <div className="relative">
                  {/* Clouds */}
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2">
                    <div className="w-64 h-32 bg-gradient-to-t from-white/20 to-transparent rounded-full blur-xl"></div>
                  </div>

                  {/* Rocket */}
                  <div className="relative z-10">
                    <div className="w-24 h-40 bg-gradient-to-b from-orange-500 to-orange-600 rounded-t-full mx-auto">
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-20 bg-gradient-to-b from-orange-400 to-yellow-400 rounded-b-lg"></div>
                    </div>
                  </div>

                  {/* Message Cards (floating) */}
                  <div className="absolute -right-20 top-10 space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="bg-blue-500/80 backdrop-blur rounded-lg p-3 w-32 animate-pulse"
                        style={{ animationDelay: `${i * 0.3}s` }}
                      >
                        <div className="h-2 bg-white/60 rounded mb-2"></div>
                        <div className="h-2 bg-white/40 rounded w-3/4"></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
