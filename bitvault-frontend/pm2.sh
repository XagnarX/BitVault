#!/bin/bash

# BitVault Frontend PM2 管理脚本
# Usage: ./pm2.sh [start|stop|restart|status|logs|monitor|reload]

APP_NAME="bitvault-frontend"
ECOSYSTEM_FILE="ecosystem.config.js"

case "$1" in
  start)
    echo "🚀 启动 $APP_NAME..."
    pm2 start $ECOSYSTEM_FILE --env production
    ;;
  
  start-dev)
    echo "🛠️ 启动开发模式 $APP_NAME..."
    pm2 start $ECOSYSTEM_FILE --env development
    ;;
  
  stop)
    echo "⛔ 停止 $APP_NAME..."
    pm2 stop $APP_NAME
    ;;
  
  restart)
    echo "🔄 重启 $APP_NAME..."
    pm2 restart $APP_NAME
    ;;
  
  reload)
    echo "🔄 零停机重启 $APP_NAME..."
    pm2 reload $APP_NAME
    ;;
  
  delete)
    echo "🗑️ 删除 $APP_NAME..."
    pm2 delete $APP_NAME
    ;;
  
  status)
    echo "📊 查看 $APP_NAME 状态..."
    pm2 status $APP_NAME
    ;;
  
  logs)
    echo "📋 查看 $APP_NAME 日志..."
    pm2 logs $APP_NAME
    ;;
  
  monitor)
    echo "🖥️ 打开 PM2 监控面板..."
    pm2 monit
    ;;
  
  build)
    echo "🏗️ 构建项目..."
    npm run build
    ;;
  
  deploy)
    echo "🚀 构建并部署..."
    npm run build
    pm2 start $ECOSYSTEM_FILE --env production
    ;;
  
  setup)
    echo "⚙️ 初始化 PM2 设置..."
    # 创建日志目录
    mkdir -p logs
    
    # 安装 PM2 (如果没有安装)
    if ! command -v pm2 &> /dev/null; then
        echo "📦 安装 PM2..."
        npm install -g pm2
    fi
    
    # 设置 PM2 开机自启
    pm2 startup
    echo "✅ PM2 设置完成"
    ;;
  
  save)
    echo "💾 保存当前 PM2 进程列表..."
    pm2 save
    ;;
  
  *)
    echo "使用方法: $0 {start|start-dev|stop|restart|reload|delete|status|logs|monitor|build|deploy|setup|save}"
    echo ""
    echo "命令说明:"
    echo "  start      - 生产模式启动应用"
    echo "  start-dev  - 开发模式启动应用"
    echo "  stop       - 停止应用"
    echo "  restart    - 重启应用"
    echo "  reload     - 零停机重启(生产推荐)"
    echo "  delete     - 删除应用进程"
    echo "  status     - 查看应用状态"
    echo "  logs       - 查看应用日志"
    echo "  monitor    - 打开监控面板"
    echo "  build      - 构建项目"
    echo "  deploy     - 构建并部署"
    echo "  setup      - 初始化PM2环境"
    echo "  save       - 保存进程列表"
    exit 1
    ;;
esac