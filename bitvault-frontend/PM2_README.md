# BitVault Frontend - PM2 部署指南

## 快速开始

### 1. 初始化环境
```bash
# 进入项目目录
cd bitvault-frontend

# 初始化 PM2 环境（首次使用）
./pm2.sh setup
# 或者
npm run pm2:setup
```

### 2. 构建和部署
```bash
# 构建并部署到生产环境
./pm2.sh deploy
# 或者
npm run pm2:deploy
```

## 常用命令

### 应用管理
```bash
# 启动应用（生产模式）
./pm2.sh start
npm run pm2:start

# 启动应用（开发模式）
./pm2.sh start-dev

# 停止应用
./pm2.sh stop
npm run pm2:stop

# 重启应用
./pm2.sh restart
npm run pm2:restart

# 零停机重新加载（推荐用于生产）
./pm2.sh reload

# 删除应用
./pm2.sh delete
```

### 监控和日志
```bash
# 查看应用状态
./pm2.sh status
npm run pm2:status

# 查看实时日志
./pm2.sh logs
npm run pm2:logs

# 打开监控面板
./pm2.sh monitor

# 保存当前进程列表
./pm2.sh save
```

### 单独构建
```bash
# 仅构建项目
./pm2.sh build
npm run build
```

## PM2 配置详解

### ecosystem.config.js 主要配置：

- **集群模式**: `instances: 'max'` - 使用所有CPU核心
- **内存限制**: `max_memory_restart: '500M'` - 超过500MB自动重启
- **日志管理**: 分别记录错误日志和输出日志
- **自动重启**: 异常退出时自动重启，最多10次

### 端口配置
- 默认端口: `3000`
- 可通过环境变量 `PORT` 修改

## 生产环境最佳实践

### 1. 部署流程
```bash
# 1. 停止旧版本
./pm2.sh stop

# 2. 拉取最新代码
git pull origin main

# 3. 安装依赖
npm install

# 4. 构建并部署
./pm2.sh deploy
```

### 2. 监控和维护
```bash
# 定期检查状态
pm2 status

# 查看内存使用情况
pm2 monit

# 重新加载配置（无停机）
pm2 reload bitvault-frontend
```

### 3. 日志管理
日志文件位置：`./logs/`
- `combined.log` - 综合日志
- `out.log` - 标准输出日志  
- `error.log` - 错误日志

### 4. 开机自启设置
```bash
# 设置开机自启（仅需执行一次）
pm2 startup

# 保存当前进程列表
pm2 save
```

## 故障排除

### 应用无法启动
```bash
# 检查 Next.js 构建是否成功
npm run build

# 检查端口是否被占用
lsof -i :3000

# 查看错误日志
./pm2.sh logs
```

### 内存使用过高
调整 `ecosystem.config.js` 中的 `max_memory_restart` 值

### 想要使用不同端口
```bash
# 临时使用不同端口
PORT=3001 ./pm2.sh start

# 或修改 ecosystem.config.js 中的 PORT 配置
```

## 环境变量

在 `ecosystem.config.js` 中可配置：

```javascript
env_production: {
  NODE_ENV: 'production',
  PORT: 3000,
  // 添加其他环境变量
}
```

## 注意事项

⚠️ **生产环境注意**：
- 确保已执行 `npm run build`
- 使用 `reload` 而非 `restart` 实现零停机更新
- 定期查看日志文件，避免磁盘空间不足
- 设置日志轮转避免日志文件过大

✅ **推荐做法**：
- 使用集群模式提高性能
- 配置适当的内存限制
- 设置开机自启保证服务可用性
- 定期备份和更新