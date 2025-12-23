export default function Roadmap() {
  const roadmapItems = [
    {
      quarter: "2025 Q1",
      title: "平台基础建设",
      status: "completed",
      tasks: [
        "智能合约开发完成",
        "安全审计通过",
        "测试网络部署"
      ]
    },
    {
      quarter: "2025 Q2", 
      title: "产品上线运营",
      status: "in-progress",
      tasks: [
        "主网正式上线",
        "用户界面优化",
        "客户服务体系"
      ]
    },
    {
      quarter: "2025 Q3",
      title: "功能扩展升级",
      status: "planned", 
      tasks: [
        "多币种支持",
        "高级交易功能",
        "移动端APP发布"
      ]
    },
    {
      quarter: "2025 Q4",
      title: "生态系统完善",
      status: "planned",
      tasks: [
        "合作伙伴集成",
        "治理代币发布",
        "社区自治启动"
      ]
    },
    {
      quarter: "2026 Q1",
      title: "全球化布局",
      status: "future",
      tasks: [
        "多地区合规认证",
        "国际市场拓展", 
        "机构客户服务"
      ]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-500";
      case "in-progress": return "bg-orange-500";
      case "planned": return "bg-blue-500";
      case "future": return "bg-gray-500";
      default: return "bg-gray-500";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "completed": return "已完成";
      case "in-progress": return "进行中";
      case "planned": return "计划中";
      case "future": return "未来";
      default: return "";
    }
  };

  return (
    <section className="w-full bg-black text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-12">Roadmap</h2>
        
        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-gray-700"></div>
          
          {/* Roadmap Items */}
          <div className="space-y-12">
            {roadmapItems.map((item, index) => (
              <div key={index} className="relative flex items-start">
                {/* Timeline Dot */}
                <div className={`w-16 h-16 rounded-full ${getStatusColor(item.status)} flex items-center justify-center text-black font-bold text-sm relative z-10`}>
                  {item.quarter.split(' ')[1]}
                </div>
                
                {/* Content Card */}
                <div className="ml-8 flex-1 bg-[#1a1a1a] rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-orange-500">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-400 text-sm">{item.quarter}</span>
                      <span className={`px-3 py-1 rounded-full text-xs text-black font-semibold ${getStatusColor(item.status)}`}>
                        {getStatusText(item.status)}
                      </span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {item.tasks.map((task, taskIndex) => (
                      <div key={taskIndex} className="bg-gray-800 rounded-lg p-3">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${
                            item.status === 'completed' ? 'bg-green-400' : 
                            item.status === 'in-progress' ? 'bg-orange-400' : 'bg-gray-400'
                          }`}></div>
                          <span className="text-gray-300 text-sm">{task}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 bg-[#1a1a1a] rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-500 mb-2">Q1 2025</div>
              <div className="text-gray-400 text-sm">基础建设完成</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-500 mb-2">Q2 2025</div>
              <div className="text-gray-400 text-sm">产品正式上线</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-500 mb-2">Q3-Q4</div>
              <div className="text-gray-400 text-sm">功能扩展阶段</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-500 mb-2">2026+</div>
              <div className="text-gray-400 text-sm">全球化布局</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}