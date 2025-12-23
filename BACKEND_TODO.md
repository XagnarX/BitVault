# BitVault Backend Development TodoList

## 技术栈
- **框架**: Gin
- **数据库**: PostgreSQL
- **语言**: Golang

---

## Phase 1: 项目基础搭建 (Priority: 🔴 HIGH)

### 1.1 项目初始化
- [ ] 创建 Go 项目目录结构
  ```
  bitvault-backend/
  ├── cmd/
  │   └── server/
  │       └── main.go
  ├── internal/
  │   ├── api/          # API handlers
  │   ├── models/       # 数据模型
  │   ├── repository/   # 数据库访问层
  │   ├── service/      # 业务逻辑层
  │   └── middleware/   # 中间件
  ├── config/           # 配置文件
  ├── migrations/       # 数据库迁移
  └── pkg/              # 公共包
  ```
- [ ] 初始化 Go modules
- [ ] 安装依赖包
  - `github.com/gin-gonic/gin`
  - `gorm.io/gorm`
  - `gorm.io/driver/postgres`
  - `github.com/joho/godotenv`
  - `github.com/golang-jwt/jwt/v5`

### 1.2 配置管理
- [ ] 创建 `.env` 配置文件
  - 数据库连接配置
  - 服务端口配置
  - JWT Secret
  - CORS 配置
- [ ] 实现 config 加载模块

### 1.3 数据库设计
- [ ] 设计数据库 Schema
- [ ] 创建数据库迁移文件
- [ ] 实现数据库连接池

---

## Phase 2: 数据库表设计 (Priority: 🔴 HIGH)

### 2.1 用户相关表
```sql
-- users 用户表
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    wallet_address VARCHAR(42) UNIQUE NOT NULL,
    nonce VARCHAR(64),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- user_profiles 用户资料表（可选）
CREATE TABLE user_profiles (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    email VARCHAR(255),
    kyc_status VARCHAR(20) DEFAULT 'none',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 2.2 质押相关表
```sql
-- stakes 质押记录表
CREATE TABLE stakes (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    btc_amount DECIMAL(18, 8) NOT NULL,
    vbtc_amount DECIMAL(18, 8) NOT NULL,
    apr DECIMAL(5, 2),
    stake_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) DEFAULT 'active',
    tx_hash VARCHAR(66)
);

-- vbtc_balances vBTC 余额表
CREATE TABLE vbtc_balances (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) UNIQUE,
    balance DECIMAL(18, 8) DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 2.3 融资相关表
```sql
-- financing_projects 融资项目表
CREATE TABLE financing_projects (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    total_amount DECIMAL(18, 8) NOT NULL,
    raised_amount DECIMAL(18, 8) DEFAULT 0,
    apr DECIMAL(5, 2) NOT NULL,
    hashrate DECIMAL(18, 2),
    start_time TIMESTAMP,
    end_time TIMESTAMP,
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- financing_investments 融资投资记录表
CREATE TABLE financing_investments (
    id SERIAL PRIMARY KEY,
    project_id INTEGER REFERENCES financing_projects(id),
    user_id INTEGER REFERENCES users(id),
    btc_amount DECIMAL(18, 8) NOT NULL,
    rvbtc_amount DECIMAL(18, 8) NOT NULL,
    invest_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) DEFAULT 'active'
);

-- rvbtc_balances rVBTC 余额表
CREATE TABLE rvbtc_balances (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    project_id INTEGER REFERENCES financing_projects(id),
    balance DECIMAL(18, 8) DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, project_id)
);
```

### 2.4 提现相关表
```sql
-- withdrawals 提现记录表
CREATE TABLE withdrawals (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    amount DECIMAL(18, 8) NOT NULL,
    wallet_address VARCHAR(42) NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    processed_at TIMESTAMP,
    tx_hash VARCHAR(66)
);
```

### 2.5 交易历史表
```sql
-- transactions 交易记录表
CREATE TABLE transactions (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    type VARCHAR(20) NOT NULL,  -- stake, withdraw, invest, etc.
    amount DECIMAL(18, 8) NOT NULL,
    currency VARCHAR(10),  -- BTC, vBTC, rVBTC
    status VARCHAR(20),
    tx_hash VARCHAR(66),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 2.6 统计数据表
```sql
-- metrics 指标数据表
CREATE TABLE metrics (
    id SERIAL PRIMARY KEY,
    tvl DECIMAL(18, 8) DEFAULT 0,
    apr DECIMAL(5, 2) DEFAULT 0,
    total_hashrate DECIMAL(18, 2) DEFAULT 0,
    rvbtc_supply DECIMAL(18, 8) DEFAULT 0,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- defi_protocols DeFi协议表
CREATE TABLE defi_protocols (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    color VARCHAR(50),
    logo_url VARCHAR(255),
    active BOOLEAN DEFAULT true,
    display_order INTEGER
);
```

---

## Phase 3: 核心业务模块 (Priority: 🔴 HIGH)

### 3.1 用户 & 钱包模块
- [ ] **POST /api/auth/nonce** - 获取签名 nonce
  - 输入: `{ wallet_address }`
  - 输出: `{ nonce }`

- [ ] **POST /api/auth/verify** - 验证钱包签名并登录
  - 输入: `{ wallet_address, signature }`
  - 输出: `{ token, user }`

- [ ] **GET /api/user/profile** - 获取用户信息
  - 需要 JWT 认证
  - 输出: 用户基本信息 + 余额

### 3.2 质押模块 (Staking)
- [ ] **POST /api/stake** - 质押 BTC
  - 输入: `{ amount }`
  - 业务逻辑:
    - 计算 vBTC 数量
    - 创建质押记录
    - 更新 vBTC 余额
  - 输出: `{ stake_id, vbtc_amount }`

- [ ] **GET /api/stake/balance** - 查询 vBTC 余额
  - 输出: `{ balance, btc_value }`

- [ ] **GET /api/stake/history** - 查询质押历史
  - 输出: 质押记录列表

- [ ] **POST /api/stake/redeem** - 赎回 vBTC
  - 输入: `{ vbtc_amount }`
  - 输出: `{ btc_amount, tx_id }`

### 3.3 融资模块 (Financing)
- [ ] **GET /api/financing/projects** - 获取融资项目列表
  - 输出: 项目列表（含进度、APR、算力）

- [ ] **GET /api/financing/projects/:id** - 获取项目详情
  - 输出: 项目详细信息

- [ ] **POST /api/financing/invest** - 投资项目
  - 输入: `{ project_id, amount }`
  - 业务逻辑:
    - 创建投资记录
    - 发行 rVBTC
    - 更新项目进度
  - 输出: `{ investment_id, rvbtc_amount }`

- [ ] **GET /api/financing/my-investments** - 我的投资记录
  - 输出: 投资列表

### 3.4 提现模块 (Withdrawal)
- [ ] **POST /api/withdraw** - 创建提现申请
  - 输入: `{ amount, wallet_address }`
  - 输出: `{ withdrawal_id }`

- [ ] **GET /api/withdraw/history** - 提现历史
  - 输出: 提现记录列表

- [ ] **GET /api/withdraw/status/:id** - 查询提现状态
  - 输出: `{ status, tx_hash }`

---

## Phase 4: 数据展示 API (Priority: 🟡 MEDIUM)

### 4.1 首页数据 API
- [ ] **GET /api/metrics/realtime** - 实时指标
  - 输出:
    ```json
    {
      "apr": 6.5,
      "tvl": 1923721,
      "total_staked": 100000000,
      "total_hashrate": 55.12
    }
    ```

- [ ] **GET /api/metrics/history** - 历史数据
  - 查询参数: `period` (7d/30d/90d)
  - 输出: 时间序列数据

### 4.2 DeFi 协议 API
- [ ] **GET /api/defi/protocols** - 获取协议列表
  - 输出: Uniswap, Curve, Aave 等协议信息

---

## Phase 5: 历史记录 API (Priority: 🟡 MEDIUM)

### 5.1 交易历史
- [ ] **GET /api/history/transactions** - 获取交易历史
  - 查询参数: `type`, `page`, `limit`
  - 输出: 分页的交易记录

- [ ] **GET /api/history/rewards** - 收益历史
  - 输出: 每日收益记录

---

## Phase 6: 管理后台 API (Priority: 🟢 LOW)

### 6.1 项目管理
- [ ] **POST /api/admin/projects** - 创建融资项目
- [ ] **PUT /api/admin/projects/:id** - 更新项目信息
- [ ] **DELETE /api/admin/projects/:id** - 删除项目

### 6.2 用户管理
- [ ] **GET /api/admin/users** - 用户列表
- [ ] **GET /api/admin/users/:id** - 用户详情

### 6.3 财务管理
- [ ] **GET /api/admin/revenue** - 协议收入统计
- [ ] **GET /api/admin/withdrawals** - 提现审核列表
- [ ] **POST /api/admin/withdrawals/:id/approve** - 审批提现

---

## Phase 7: 辅助功能 (Priority: 🟢 LOW)

### 7.1 工具 API
- [ ] **GET /api/utils/btc-price** - 获取 BTC 实时价格
  - 对接 CoinGecko 或 Binance API

- [ ] **GET /api/utils/gas-estimate** - Gas 费估算

### 7.2 中间件
- [ ] JWT 认证中间件
- [ ] CORS 中间件
- [ ] 日志记录中间件
- [ ] 错误处理中间件
- [ ] 限流中间件（简单实现）

---

## Phase 8: 测试 & 部署 (Priority: 🟡 MEDIUM)

### 8.1 测试
- [ ] 单元测试（核心业务逻辑）
- [ ] API 集成测试
- [ ] 使用 Postman/curl 测试所有接口

### 8.2 部署
- [ ] 编写 Dockerfile
- [ ] 编写 docker-compose.yml（含 PostgreSQL）
- [ ] 环境变量配置
- [ ] 数据库迁移脚本

---

## 开发顺序建议

### Week 1: 基础搭建
1. ✅ 项目初始化
2. ✅ 数据库设计和迁移
3. ✅ 用户认证模块

### Week 2: 核心功能
4. ✅ 质押 API
5. ✅ 提现 API
6. ✅ 首页数据 API

### Week 3: 扩展功能
7. ✅ 融资 API
8. ✅ 历史记录 API
9. ✅ DeFi 协议 API

### Week 4: 完善和测试
10. ✅ 管理后台 API
11. ✅ 测试和 Bug 修复
12. ✅ 部署上线

---

## 注意事项

### ⚠️ 安全性
- [ ] 所有金额计算使用 `decimal.Decimal`，避免浮点数精度问题
- [ ] SQL 注入防护（使用 GORM 参数化查询）
- [ ] API 限流保护
- [ ] 敏感操作需要二次验证

### ⚠️ 数据一致性
- [ ] 使用数据库事务处理关键业务
- [ ] 余额更新需要加锁或使用乐观锁
- [ ] 定期对账检查

### ⚠️ 性能优化
- [ ] 数据库索引优化
- [ ] 批量查询优化
- [ ] 分页查询实现

---

## Mock 数据考虑

在智能合约未上线前，需要 Mock 以下数据：
- [ ] BTC 价格（可对接真实 API）
- [ ] APR 数值（配置文件或数据库）
- [ ] TVL 计算（基于数据库记录）
- [ ] 算力数据（随机生成或配置）

---

## API 文档

建议使用 Swagger 生成 API 文档：
- [ ] 安装 `swag` 工具
- [ ] 添加 Swagger 注释
- [ ] 生成和部署文档

---

## 下一步

**请确认：**
1. 这个 TodoList 的功能范围是否合适？
2. 需要增加或删减哪些功能？
3. 优先级是否需要调整？

**我可以立即开始：**
- 生成项目骨架代码
- 实现数据库迁移脚本
- 实现核心 API 接口

你想从哪个模块开始？
