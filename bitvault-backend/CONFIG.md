# Backend Configuration Guide

## 配置方式

后端服务支持通过 `.env` 文件配置所有参数，修改配置后需要重启服务生效。

## 配置文件位置

```
bitvault-backend/.env
```

如果文件不存在，复制 `.env.example` 创建：
```bash
cp .env.example .env
```

## 服务器配置

```bash
# Server Configuration
SERVER_PORT=10112      # 服务器端口（默认 8080）
GIN_MODE=debug         # 运行模式：debug / release
```

## Mock 数据配置（初始值）

这些值会在服务启动时作为 metrics 的初始值，**之后会随用户操作动态变化**：

```bash
# Mock Data Configuration
MOCK_MODE=true              # 是否启用 Mock 模式（true/false）
DEFAULT_APR=6.5             # 年化收益率（%）
INITIAL_TVL=2923721         # 初始 TVL（Total Value Locked）
INITIAL_STAKED=10000        # 初始总质押量（BTC）
TOTAL_HASHRATE=55.12        # 总算力（EH/s）
RVBTC_SUPPLY=100000000      # rVBTC 总供应量
ACTIVE_USERS=5678           # 活跃用户数（质押者数量）
MAX_TRANSACTION_COST=0.5    # 最大交易成本（美元）
```

### 动态变化的值

- **TVL** 和 **TotalStaked**：
  - 用户 stake → 增加
  - 用户 withdraw → 减少

- **ActiveUsers** 和 **MaxTransactionCost**：从配置读取（每天更新可以手动修改配置）

- **APR**：保持配置值不变（除非手动修改配置）

## 数据库配置（暂未使用）

```bash
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USER=bitvault
DB_PASSWORD=bitvault_password
DB_NAME=bitvault_db
DB_SSLMODE=disable
```

## JWT 配置

```bash
# JWT Configuration
JWT_SECRET=your-secret-key-change-in-production  # 生产环境必须修改！
JWT_EXPIRES_IN=24h                               # Token 有效期
```

## CORS 配置

```bash
# CORS Configuration
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001
```

## 配置修改流程

1. 编辑 `.env` 文件
2. 重新编译（如果修改了代码）：
   ```bash
   go build -o bin/bitvault-backend cmd/server/main.go
   ```
3. 重启服务：
   ```bash
   ./start.sh
   ```
   或者
   ```bash
   ./bin/bitvault-backend
   ```

## 查看当前配置

启动服务时会输出配置信息：
```
2025/11/09 19:00:00 Starting BitVault Backend (Mock Mode: true)
2025/11/09 19:00:00 Server starting on port 10112...
```

## API 测试

配置生效后可以通过以下 API 查看数据：

```bash
# 查看实时 metrics（包含配置的初始值）
curl http://localhost:10112/api/v1/metrics/realtime
```

返回示例：
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "apr": "6.5",
    "tvl": "2923721",
    "total_hashrate": "55.12",
    "rvbtc_supply": "100000000",
    "total_staked": "0",
    "active_users": 0,
    "timestamp": "2025-11-09 19:00:00"
  }
}
```
