# BitVault 前端页面功能分析 & 后端接口需求

## 📄 前端页面清单

### 1. 首页 (`/`)
**功能:**
- 展示协议概览（Hero Section）
- 显示 APR (6.5%) 和 TVL ($100,000,000)
- 显示 rVBTC 供应量和总算力
- DeFi 集成展示
- 团队和社区信息
- 订阅表单

**需要的后端接口:**
- ✅ `GET /api/v1/metrics/realtime` - 获取 APR、TVL、总算力数据
- ✅ `GET /api/v1/defi/protocols` - 获取 DeFi 协议列表

---

### 2. 关于页面 (`/about`)
**功能:**
- 展示项目信息
- 路线图
- 常见问题

**需要的后端接口:**
- 无（纯展示页面）

---

### 3. 质押教程页面 (`/stake`)
**功能:**
- 详细讲解 BTC 流动性质押概念
- 展示质押流程
- 展示统计数据

**需要的后端接口:**
- 无特殊接口（纯教程）

---

### 4. 质押操作页面 (`/stake-action`) ⭐ 关键页面
**功能:**
- 连接钱包
- 获取钱包 BTC 余额
- 输入质押数量
- 发送 BTC 到平台地址
- 提交质押请求
- 显示实时协议数据（APR、总质押量、质押者数量、VBTC 市值、我的 VBTC）

**用户流程:**
1. 连接钱包 → 2. 获取 nonce → 3. 签名消息 → 4. 验证签名获取 JWT token
5. 发送 BTC 交易 → 6. 提交质押请求 → 7. 查看质押历史

**需要的后端接口:**
- ✅ `POST /api/v1/auth/nonce` - 获取签名 nonce
  - 入参: `{ wallet_address }`
  - 出参: `{ nonce, message, wallet_address }`

- ✅ `POST /api/v1/auth/verify` - 验证签名并获取 JWT token
  - 入参: `{ wallet_address, signature, message }`
  - 出参: `{ token, user_id, wallet_address }`

- ✅ `POST /api/v1/stake` - 提交质押请求
  - 入参: `{ btc_amount, tx_hash, wallet_address }`
  - 出参: `{ stake_id, status, message }`
  - 需要 JWT 认证

- ✅ `GET /api/v1/metrics/realtime` - 获取实时协议数据
  - 出参: `{ apr, tvl, total_staked, total_hashrate, vbtc_market_cap }`

- ✅ `GET /api/v1/stake/my-vbtc-balance` (新增) - 获取用户 VBTC 余额
  - 出参: `{ vbtc_balance, btc_value }`
  - 需要 JWT 认证

- ✅ `GET /api/v1/stake/stats` (新增) - 获取质押统计
  - 出参: `{ total_staked, staker_count, vbtc_market_cap, user_vbtc_balance }`

---

### 5. 质押详情页面 (`/stake-details`)
**功能:**
- 显示 VBTC 余额
- 显示质押历史记录
- 显示收益详情
- 显示赎回状态（未到期/已到期）

**需要的后端接口:**
- ✅ `GET /api/v1/stake/balance` - 获取 vBTC 余额
  - 出参: `{ balance, btc_value }`
  - 需要 JWT 认证

- ✅ `GET /api/v1/stake/history?page=1&limit=20` - 获取质押历史
  - 出参: `{ stakes: [...], total: number }`
  - 需要 JWT 认证
  - 返回字段: `id, btc_amount, vbtc_amount, apr, stake_time, maturity_time, status, tx_hash`

- ✅ `GET /api/v1/stake/:id` - 获取单个质押详情
  - 出参: 完整的质押信息
  - 需要 JWT 认证

---

### 6. 提现页面 (`/withdrawal`)
**功能:**
- 检查钱包连接（未连接则重定向到 /subscribe）
- 显示 vBTC 余额
- 显示已到期可赎回额度
- 显示未到期锁仓金额
- 输入提现金额
- 提交提现申请

**需要的后端接口:**
- ✅ `GET /api/v1/withdrawal/available-balance` (新增) - 获取可提现金额
  - 出参: `{ available_balance, locked_balance, total_balance }`
  - 需要 JWT 认证

- ✅ `POST /api/v1/withdrawal` - 创建提现请求
  - 入参: `{ amount, wallet_address }`
  - 出参: `{ withdrawal_id, status }`
  - 需要 JWT 认证

- ✅ `GET /api/v1/withdrawal/history?page=1&limit=20` - 提现历史
  - 出参: `{ withdrawals: [...], total: number }`
  - 需要 JWT 认证

---

### 7. 交易历史页面 (`/history`)
**功能:**
- 检查钱包连接（未连接则重定向到 /subscribe）
- 显示 vBTC 余额
- 显示所有交易记录（质押、赎回、Swap、奖励等）
- 支持分页

**交易类型:**
- 到期赎回 (redemption)
- Swap 交易 (swap)
- 产品奖励 (reward)
- 产品购买 (purchase/stake)

**需要的后端接口:**
- ✅ `GET /api/v1/history/transactions?page=1&limit=20&type=all` - 交易历史
  - 出参: `{ transactions: [...], total: number }`
  - 需要 JWT 认证
  - 返回字段: `id, type, date, amount, currency, status, tx_hash`

- ✅ `GET /api/v1/history/rewards?page=1&limit=20` (新增) - 收益历史
  - 出参: `{ rewards: [...], total: number }`
  - 需要 JWT 认证

---

### 8. RWA 融资教程页面 (`/finance`)
**功能:**
- 讲解 RWA 融资概念
- 展示参与流程
- 展示好处
- 展示经济模型

**需要的后端接口:**
- 无（纯教程）

---

### 9. RWA 融资表单页面 (`/rwa-finance`)
**功能:**
- 显示融资池统计数据
- 融资项目列表
- 表单提交（email, telegram, target amount, miner details）
- 显示融资详情

**需要的后端接口:**
- ✅ `GET /api/v1/financing/projects?page=1&limit=20` - 获取融资项目列表
  - 出参: `{ projects: [...], total: number }`
  - 返回字段: `id, name, description, total_amount, raised_amount, apr, hashrate, status`

- ✅ `GET /api/v1/financing/projects/:id` - 获取项目详情
  - 出参: 完整项目信息

- ✅ `POST /api/v1/financing/invest` - 投资项目
  - 入参: `{ project_id, amount }`
  - 出参: `{ investment_id, rvbtc_amount }`
  - 需要 JWT 认证

- ✅ `GET /api/v1/financing/my-investments?page=1&limit=20` (新增) - 我的投资
  - 出参: `{ investments: [...], total: number }`
  - 需要 JWT 认证

- ✅ `POST /api/v1/financing/applications` (新增) - 提交融资申请
  - 入参: `{ email, telegram, email_alt, target_amount, miner_details }`
  - 出参: `{ application_id, status }`

- ✅ `GET /api/v1/financing/pool-stats` (新增) - 获取融资池统计
  - 出参: `{ total_financing, raised, active_projects, total_miners }`

---

### 10. 订阅页面 (`/subscribe`)
**功能:**
- 订阅表单
- 显示订阅信息

**需要的后端接口:**
- ✅ `POST /api/v1/subscription` (新增) - 提交订阅
  - 入参: `{ email }`
  - 出参: `{ subscription_id }`

---

## 📊 后端接口汇总

### 必需接口 (关键)

#### 认证类 (2 个)
1. `POST /api/v1/auth/nonce` - 获取签名 nonce
2. `POST /api/v1/auth/verify` - 验证签名获取 JWT

#### 质押类 (4 个)
3. `POST /api/v1/stake` - 创建质押
4. `GET /api/v1/stake/balance` - 获取 vBTC 余额
5. `GET /api/v1/stake/history` - 质押历史
6. `GET /api/v1/stake/:id` - 质押详情

#### 提现类 (3 个)
7. `POST /api/v1/withdrawal` - 创建提现
8. `GET /api/v1/withdrawal/available-balance` - 可提现余额
9. `GET /api/v1/withdrawal/history` - 提现历史

#### 融资类 (5 个)
10. `GET /api/v1/financing/projects` - 项目列表
11. `GET /api/v1/financing/projects/:id` - 项目详情
12. `POST /api/v1/financing/invest` - 投资项目
13. `GET /api/v1/financing/my-investments` - 我的投资
14. `POST /api/v1/financing/applications` - 融资申请
15. `GET /api/v1/financing/pool-stats` - 融资池统计

#### 历史类 (2 个)
16. `GET /api/v1/history/transactions` - 交易历史
17. `GET /api/v1/history/rewards` - 收益历史

#### 指标类 (2 个)
18. `GET /api/v1/metrics/realtime` - 实时指标
19. `GET /api/v1/defi/protocols` - DeFi 协议列表

#### 其他 (1 个)
20. `POST /api/v1/subscription` - 订阅

**共计: 20 个 API 接口**

---

## 🎯 优先级排序

### 第一阶段（必须完成）- Week 1
1. ✅ Auth API (2 个) - 解锁所有其他功能
2. ✅ Stake API (4 个) - 核心功能
3. ✅ Metrics API (1 个) - 数据展示

**这 7 个接口完成后，可以实现:**
- 钱包连接和认证
- 质押功能
- 首页数据展示
- 质押详情页面

### 第二阶段 - Week 2
4. ✅ Withdrawal API (3 个) - 用户提现
5. ✅ History API (2 个) - 交易历史
6. ✅ DeFi Protocols (1 个) - 协议列表

### 第三阶段 - Week 3
7. ✅ Financing API (6 个) - RWA 融资
8. ✅ Subscription API (1 个) - 订阅功能

---

## 📋 接口实现检查清单

| 接口 | 状态 | 优先级 | 工作量 |
|------|------|--------|--------|
| POST /auth/nonce | ❌ | 🔴 必须 | 1h |
| POST /auth/verify | ❌ | 🔴 必须 | 1.5h |
| POST /stake | ❌ | 🔴 必须 | 2h |
| GET /stake/balance | ❌ | 🔴 必须 | 1h |
| GET /stake/history | ❌ | 🔴 必须 | 1.5h |
| GET /stake/:id | ❌ | 🟡 高 | 1h |
| GET /metrics/realtime | ❌ | 🔴 必须 | 1h |
| POST /withdrawal | ❌ | 🟡 高 | 1.5h |
| GET /withdrawal/available-balance | ❌ | 🟡 高 | 1h |
| GET /withdrawal/history | ❌ | 🟡 高 | 1.5h |
| GET /history/transactions | ❌ | 🟡 高 | 1.5h |
| GET /history/rewards | ❌ | 🟡 中 | 1h |
| GET /financing/projects | ❌ | 🟡 中 | 1.5h |
| GET /financing/projects/:id | ❌ | 🟡 中 | 1h |
| POST /financing/invest | ❌ | 🟡 中 | 2h |
| GET /financing/my-investments | ❌ | 🟡 中 | 1.5h |
| POST /financing/applications | ❌ | 🟢 低 | 1h |
| GET /financing/pool-stats | ❌ | 🟡 中 | 1h |
| GET /defi/protocols | ❌ | 🟡 中 | 1h |
| POST /subscription | ❌ | 🟢 低 | 0.5h |

**总工作量: ~30 小时**
**第一阶段: ~7 小时**

---

## 🛠️ 实现建议

### Repository 层需要实现的操作

```go
// UserRepository
- GetOrCreateUser(walletAddress string) (*User, error)
- GetUserByID(id uint) (*User, error)
- UpdateUserNonce(id uint, nonce string) error

// StakeRepository
- CreateStake(stake *Stake) error
- GetStakeByID(id uint) (*Stake, error)
- GetUserStakes(userID uint, page, limit int) ([]Stake, int64, error)
- UpdateStakeStatus(id uint, status string) error
- GetTotalStaked() (decimal.Decimal, error)
- GetStakerCount() (int64, error)

// WithdrawalRepository
- CreateWithdrawal(withdrawal *Withdrawal) error
- GetWithdrawalByID(id uint) (*Withdrawal, error)
- GetUserWithdrawals(userID uint, page, limit int) ([]Withdrawal, int64, error)
- UpdateWithdrawalStatus(id uint, status string, txHash string) error

// VBTCBalanceRepository
- GetBalance(userID uint) (*VBTCBalance, error)
- UpdateBalance(userID uint, amount decimal.Decimal) error
- GetAvailableBalance(userID uint) (decimal.Decimal, error) // 考虑锁仓期

// FinancingRepository
- CreateProject(project *FinancingProject) error
- GetProjectByID(id uint) (*FinancingProject, error)
- GetProjects(page, limit int) ([]FinancingProject, int64, error)
- CreateInvestment(investment *FinancingInvestment) error
- GetUserInvestments(userID uint, page, limit int) ([]FinancingInvestment, int64, error)

// TransactionRepository
- CreateTransaction(tx *Transaction) error
- GetUserTransactions(userID uint, page, limit int) ([]Transaction, int64, error)

// MetricsRepository
- GetLatestMetrics() (*Metrics, error)
- CreateMetrics(metrics *Metrics) error

// DeFiProtocolRepository
- GetAllProtocols() ([]DeFiProtocol, error)
```

### Service 层需要实现的业务逻辑

```go
// AuthService
- GenerateNonce(walletAddress string) (string, error)
- VerifySignature(walletAddress string, signature string, message string) (*User, error)

// StakeService
- CreateStake(userID uint, btcAmount, vbtcAmount decimal.Decimal, txHash string) (*Stake, error)
- GetUserStakeBalance(userID uint) (decimal.Decimal, error)
- CalculateVBTCAmount(btcAmount decimal.Decimal) decimal.Decimal // 考虑 APR
- RedeemStake(userID uint, stakeID uint, vbtcAmount decimal.Decimal) error

// WithdrawalService
- CreateWithdrawal(userID uint, amount decimal.Decimal, walletAddress string) (*Withdrawal, error)
- GetAvailableWithdrawalAmount(userID uint) (decimal.Decimal, error)
- ProcessWithdrawal(withdrawalID uint) error

// FinancingService
- CreateProject(name, description string, ...) (*FinancingProject, error)
- InvestProject(userID uint, projectID uint, amount decimal.Decimal) (*FinancingInvestment, error)
- CalculateRVBTCAmount(btcAmount decimal.Decimal, apr decimal.Decimal) decimal.Decimal

// MetricsService
- UpdateMetrics() error
- GetRealTimeMetrics() (*MetricsDTO, error)
```

### API Handler 需要实现的端点

```go
// AuthHandler
- GetNonce(c *gin.Context)      // POST /api/v1/auth/nonce
- VerifySignature(c *gin.Context) // POST /api/v1/auth/verify

// StakeHandler
- CreateStake(c *gin.Context)   // POST /api/v1/stake
- GetBalance(c *gin.Context)    // GET /api/v1/stake/balance
- GetHistory(c *gin.Context)    // GET /api/v1/stake/history
- GetDetail(c *gin.Context)     // GET /api/v1/stake/:id

// WithdrawalHandler
- CreateWithdrawal(c *gin.Context)    // POST /api/v1/withdrawal
- GetAvailableBalance(c *gin.Context) // GET /api/v1/withdrawal/available-balance
- GetHistory(c *gin.Context)          // GET /api/v1/withdrawal/history

// FinancingHandler
- GetProjects(c *gin.Context)    // GET /api/v1/financing/projects
- GetProject(c *gin.Context)     // GET /api/v1/financing/projects/:id
- Invest(c *gin.Context)         // POST /api/v1/financing/invest
- GetMyInvestments(c *gin.Context) // GET /api/v1/financing/my-investments
- SubmitApplication(c *gin.Context) // POST /api/v1/financing/applications
- GetPoolStats(c *gin.Context)   // GET /api/v1/financing/pool-stats

// HistoryHandler
- GetTransactions(c *gin.Context) // GET /api/v1/history/transactions
- GetRewards(c *gin.Context)      // GET /api/v1/history/rewards

// MetricsHandler
- GetRealtime(c *gin.Context)    // GET /api/v1/metrics/realtime
- GetHistory(c *gin.Context)     // GET /api/v1/metrics/history

// DeFiHandler
- GetProtocols(c *gin.Context)   // GET /api/v1/defi/protocols

// SubscriptionHandler
- Subscribe(c *gin.Context)      // POST /api/v1/subscription
```
