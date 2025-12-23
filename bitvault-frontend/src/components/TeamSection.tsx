export default function TeamSection() {
  const teamMembers = [
    {
      name: "Alex Chen",
      role: "创始人 & CEO",
      description: "前 Google 资深工程师，区块链技术专家。拥有10年以上的金融科技和区块链开发经验，曾参与多个知名DeFi项目的核心开发工作。",
      avatar: "👨‍💻",
      highlight: true
    },
    {
      name: "Sarah Wong", 
      role: "技术总监",
      description: "前 Microsoft 区块链团队核心成员，智能合约安全专家。专注于DeFi协议设计和安全审计，拥有丰富的大型项目管理经验。",
      avatar: "👩‍💼",
      highlight: true
    },
    {
      name: "David Kim",
      role: "首席量化分析师", 
      description: "前华尔街量化交易专家，拥有哈佛金融工程硕士学位。在传统金融和数字资产量化交易领域拥有超过8年的实战经验。",
      avatar: "📊",
      highlight: true
    },
    {
      name: "Emma Liu",
      role: "产品设计总监",
      description: "前苹果公司产品设计师，用户体验专家。专注于金融产品的用户界面设计和交互体验优化，获得多项设计奖项。",
      avatar: "🎨",
      highlight: false
    },
    {
      name: "Michael Zhang",
      role: "安全工程师",
      description: "网络安全专家，前知名安全公司技术主管。专注于区块链安全、智能合约审计和系统安全架构设计，保障平台安全运营。",
      avatar: "🔒",
      highlight: false
    }
  ];

  return (
    <section className="w-full bg-black text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-12">团队</h2>
        
        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div 
              key={index}
              className={`bg-[#1a1a1a] rounded-2xl p-6 transition-all duration-300 hover:transform hover:scale-105 ${
                member.highlight ? 'border-2 border-orange-500' : 'border border-gray-700'
              }`}
            >
              {/* Avatar */}
              <div className="text-center mb-4">
                <div className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center text-4xl mb-4 ${
                  member.highlight ? 'bg-orange-500' : 'bg-gray-700'
                }`}>
                  {member.avatar}
                </div>
                
                {/* Orange dot for highlighted members */}
                {member.highlight && (
                  <div className="w-3 h-3 bg-orange-500 rounded-full mx-auto mb-2"></div>
                )}
              </div>
              
              {/* Member Info */}
              <div className="text-center">
                <h3 className={`text-xl font-semibold mb-1 ${
                  member.highlight ? 'text-orange-500' : 'text-white'
                }`}>
                  {member.name}
                </h3>
                <div className="text-gray-400 text-sm mb-3">{member.role}</div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {member.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Team Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-500 mb-2">20+</div>
            <div className="text-gray-400 text-sm">团队成员</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-500 mb-2">5+</div>
            <div className="text-gray-400 text-sm">年平均经验</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-500 mb-2">10+</div>
            <div className="text-gray-400 text-sm">成功项目</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-500 mb-2">24/7</div>
            <div className="text-gray-400 text-sm">技术支持</div>
          </div>
        </div>
      </div>
    </section>
  );
}