# 平台 BTC 地址配置指南

## ❓ 为什么需要配置平台地址？

### 质押流程说明

```
用户质押 BTC 的完整流程：

1. 用户在前端输入质押数量（如 0.5 BTC）
2. 点击"质押"按钮
3. 唤醒钱包插件（Unisat/OKX/Wizz）
4. 用户确认转账，BTC 转到 → **平台接收地址** ← 这个需要配置
5. 钱包返回交易 hash (txid)
6. 前端提交 txid 到后端
7. 后端监听链上确认
8. 确认后铸造 vBTC 给用户
```

**平台接收地址** = 你的项目用来接收用户质押 BTC 的地址

---

## ⚙️ 如何配置

### 步骤 1：创建配置文件

```bash
cd bitvault-frontend
cp .env.example .env.local
```

### 步骤 2：编辑配置文件

打开 `.env.local` 文件：

```env
# API 后端地址（默认值，通常不需要改）
NEXT_PUBLIC_API_URL=http://localhost:8080/api/v1

# ⚠️ 重要：配置你的平台 BTC 接收地址
NEXT_PUBLIC_PLATFORM_BTC_ADDRESS=你的BTC地址
```

### 步骤 3：重启前端服务

```bash
npm run dev
```

---

## 🏗 如何获得平台地址

### 方案 1：使用测试网地址（推荐开发/测试）

#### 选项 A：从 Unisat 钱包获取

```
1. 打开 Unisat 钱包插件
2. 点击右上角设置 ⚙️ 图标
3. 切换网络：点击 "Mainnet" → 选择 "Testnet"
4. 回到主界面
5. 点击地址区域复制（以 tb1q... 开头）
6. 粘贴到 .env.local 文件
```

示例：
```env
NEXT_PUBLIC_PLATFORM_BTC_ADDRESS=tb1qw508d6qejxtdg4y5r3zarvary0c5xw7kxpjzsx
```

#### 选项 B：在线生成测试网地址

访问：https://testnet.help/en/btcfaucet/testnet

1. 点击 "Generate Address"
2. 复制生成的 testnet 地址（tb1q... 开头）
3. 粘贴到配置文件

#### 选项 C：使用 Bitcoin Core（高级）

```bash
# 启动测试网节点
bitcoind -testnet

# 生成新地址
bitcoin-cli -testnet getnewaddress
```

---

### 方案 2：使用主网地址（生产环境）

⚠️ **警告**：主网地址会接收**真实的 BTC**，请确保安全措施！

#### 推荐：使用多签地址

**为什么需要多签？**
- 单个私钥被盗 = 所有用户资金丢失
- 多签需要多个签名才能转账，更安全

**工具推荐**：
1. **Gnosis Safe**（以太坊）- 不支持 BTC
2. **Casa**（BTC 多签钱包）- https://keys.casa/
3. **Electrum**（开源 BTC 钱包）- 支持多签

**Electrum 多签配置示例**：

```
1. 下载 Electrum: https://electrum.org/
2. 创建新钱包 → Multi-signature wallet
3. 选择签名人数（如 2/3）
   - 3 个签名人
   - 需要任意 2 个签名才能转账
4. 生成地址（bc1q... 开头）
5. 保存所有助记词（分别保管）
```

配置示例：
```env
NEXT_PUBLIC_PLATFORM_BTC_ADDRESS=bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh
```

---

## 🔒 安全最佳实践

### 开发/测试环境
✅ 使用测试网地址（tb1q...）
✅ 可以使用热钱包（方便测试）
✅ 定期清空测试币

### 生产环境
✅ **必须使用多签地址**（2/3 或 3/5）
✅ 冷钱包存储（硬件钱包 Ledger/Trezor）
✅ 热钱包只放少量资金（如总资金的 10%）
✅ 定期审计余额
✅ 启用监控告警

### 私钥管理
🔐 多签私钥分开保管
🔐 使用 HSM（硬件安全模块）存储
🔐 定期备份（异地保存）
🔐 限制访问权限（只有少数人知道）

---

## 🧪 验证配置是否正确

### 检查 1：地址格式

```bash
# 测试网地址（正确）
NEXT_PUBLIC_PLATFORM_BTC_ADDRESS=tb1qw508d6qejxtdg4y5r3zarvary0c5xw7kxpjzsx

# 主网地址（正确）
NEXT_PUBLIC_PLATFORM_BTC_ADDRESS=bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh

# 错误示例
NEXT_PUBLIC_PLATFORM_BTC_ADDRESS=tb1q...  ❌ 不完整
NEXT_PUBLIC_PLATFORM_BTC_ADDRESS=         ❌ 空白
```

### 检查 2：页面提示

启动前端后访问 http://localhost:3000/stake-action

**配置正确**：
- ✅ 不显示黄色警告条
- ✅ 点击质押会唤醒钱包

**配置错误**：
- ⚠️ 显示黄色警告："开发模式 (Mock Mode)"
- ⚠️ 质押会生成模拟交易

### 检查 3：浏览器控制台

打开浏览器控制台（F12），点击质押：

**配置正确**：
```
Sending 0.5 BTC to bc1qxy2k...
✅ BTC sent, txid: a1b2c3d4...
```

**配置错误**：
```
⚠️ Mock mode: Skipping wallet transfer
Reason: Platform BTC address not configured or invalid
✅ Generated mock txid: mock_tx_1234567890_abc
```

---

## 🐛 常见问题

### Q1: 配置后还是显示 Mock Mode？

**原因**：配置文件没生效

**解决**：
```bash
# 1. 确认文件名正确
ls -la .env.local  # 应该存在

# 2. 确认文件内容
cat .env.local

# 3. 重启开发服务器（很重要！）
# Ctrl+C 停止当前服务
npm run dev
```

### Q2: 提示 "Invalid address from tb1q..."？

**原因**：地址不完整或格式错误

**解决**：
1. 检查地址长度（应该是 42-62 个字符）
2. 测试网地址以 `tb1q` 开头
3. 主网地址以 `bc1q` 开头
4. 不要有空格或换行

### Q3: 可以使用交易所地址吗？

❌ **强烈不推荐！**

**原因**：
- 交易所可能不支持小额转账
- 可能有最低充值要求
- 无法控制私钥
- 无法证明资金所有权

**建议**：
- 创建专属的平台地址
- 使用多签钱包
- 完全控制私钥

### Q4: 测试网地址可以收真实 BTC 吗？

❌ **不能！**

- 测试网地址（tb1q...）只能接收测试币
- 主网地址（bc1q...）才能接收真实 BTC
- 两者不兼容

---

## 📊 地址类型对比

| 地址类型 | 前缀 | 网络 | 用途 | 获取测试币 |
|---------|------|------|------|-----------|
| **Testnet SegWit** | `tb1q...` | 测试网 | 开发/测试 | [水龙头](https://testnet-faucet.mempool.co/) |
| **Mainnet SegWit** | `bc1q...` | 主网 | 生产环境 | 购买/转账 |
| **Legacy** | `1...` | 主网 | 旧格式 | 不推荐 |
| **Legacy Testnet** | `m...` 或 `n...` | 测试网 | 旧格式 | 不推荐 |

---

## 🚀 快速开始（新手版）

```bash
# 1. 安装 Unisat 钱包
# 访问 https://unisat.io/ 安装浏览器插件

# 2. 切换到测试网
# Unisat 钱包 → 设置 ⚙️ → Testnet

# 3. 复制测试网地址
# 点击钱包地址复制（tb1q... 开头）

# 4. 配置项目
cd bitvault-frontend
cp .env.example .env.local
# 编辑 .env.local，粘贴地址

# 5. 启动项目
npm run dev

# 6. 测试
# 访问 http://localhost:3000/stake-action
# 确认没有黄色警告条
```

---

## 📞 需要帮助？

如果配置遇到问题：

1. 检查浏览器控制台错误
2. 查看本文档的常见问题
3. 确认地址格式正确
4. 确保重启了开发服务器

---

## ✅ 配置检查清单

部署前的最后检查：

- [ ] `.env.local` 文件存在
- [ ] `NEXT_PUBLIC_PLATFORM_BTC_ADDRESS` 已配置
- [ ] 地址格式正确（tb1q... 或 bc1q...）
- [ ] 地址完整（不是 tb1q...）
- [ ] 已重启开发服务器
- [ ] 页面无 Mock Mode 警告
- [ ] 测试质押功能正常
- [ ] 浏览器控制台无错误

**测试网部署** ✅ 准备就绪
**生产环境** ⚠️ 额外要求：多签地址、冷钱包、安全审计
