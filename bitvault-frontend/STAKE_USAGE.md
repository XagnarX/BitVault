# BitVault Frontend - Stake功能使用说明

## 🚀 快速开始

### 1. 安装依赖
```bash
cd bitvault-frontend
npm install
```

### 2. 配置环境变量
复制 `.env.example` 到 `.env.local` 并填写配置：
```bash
cp .env.example .env.local
```

编辑 `.env.local`：
```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api/v1
NEXT_PUBLIC_PLATFORM_BTC_ADDRESS=你的平台BTC接收地址
```

### 3. 启动开发服务器
```bash
npm run dev
```

访问: http://localhost:3000/stake-action

---

## 📋 功能说明

### 已实现的功能

#### ✅ BTC 钱包连接
- 使用 Unisat 钱包（BTC 原生钱包）
- 支持自动连接已授权的钱包
- 显示钱包地址和 BTC 余额

#### ✅ 用户认证
- 钱包签名认证（Web3 登录方式）
- 自动获取 nonce 并请求签名
- JWT token 自动管理（存储在 localStorage）

#### ✅ 质押功能
完整流程：
1. 用户点击"质押"按钮
2. 唤醒 Unisat 钱包
3. 用户在钱包内确认转账（发送 BTC 到平台地址）
4. 获取交易 hash（txid）
5. 自动认证（如果未登录）
6. 提交质押记录到后端
7. 显示成功消息
8. 3秒后跳转到历史记录页面

#### ✅ 错误处理
- 未连接钱包提示
- 金额验证（不能为0或超过余额）
- 交易失败提示
- 后端 API 错误提示

---

## 🔧 技术实现

### 新增文件

#### 1. `/src/hooks/useBTCWallet.ts`
BTC 钱包 Hook，封装 Unisat 钱包交互：
- `connectWallet()` - 连接钱包
- `sendBTC(address, amount)` - 发送 BTC
- `signMessage(message)` - 签名消息
- `balance` - 当前余额
- `account` - 当前地址

#### 2. `/src/lib/api.ts`
API 服务，封装后端接口调用：
- `authAPI.getNonce()` - 获取签名 nonce
- `authAPI.verify()` - 验证签名获取 token
- `stakeAPI.createStake()` - 创建质押记录
- `stakeAPI.getHistory()` - 查询质押历史
- `stakeAPI.getDetail()` - 查询质押详情

#### 3. `/src/app/stake-action/page.tsx`
质押页面（已修改）：
- 集成 BTC 钱包
- 实现完整质押流程
- 添加加载状态和错误提示

---

## 🧪 测试步骤

### 前置条件
1. 安装 Unisat 钱包浏览器插件
2. 切换到 BTC Testnet（测试网）
3. 获取测试 BTC（水龙头）
4. 后端服务正常运行（localhost:8080）

### 测试流程

#### 1. 连接钱包
- 访问 http://localhost:3000/stake-action
- 点击右上角"连接钱包"按钮
- 在 Unisat 弹窗中授权连接
- 确认余额显示正确

#### 2. 质押 BTC
- 在滑块或输入框设置质押数量（如 0.001 BTC）
- 点击"质押"按钮
- Unisat 钱包弹窗显示交易详情
- 确认交易（会扣除少量网络费）
- 等待处理（约5-10秒）
- 看到成功提示："Stake submitted successfully!"

#### 3. 查看结果
- 自动跳转到历史记录页面（或手动访问 /history）
- 在后端查询质押记录：
  ```bash
  # 如果实现了 API
  curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:8080/api/v1/stake/history
  ```

---

## ⚠️ 注意事项

### 1. 平台 BTC 地址
**必须配置**: 在 `.env.local` 中设置 `NEXT_PUBLIC_PLATFORM_BTC_ADDRESS`

生成平台地址的方法：
- 使用硬件钱包（Ledger/Trezor）
- 使用多签地址（2/3 或 3/5）
- 测试网地址生成：https://testnet-faucet.mempool.co/

### 2. 网络选择
- 开发测试：使用 **BTC Testnet**
- 生产环境：使用 **BTC Mainnet**

确保前后端网络一致！

### 3. 交易费用
- Unisat 会自动估算网络费（fee）
- 用户实际收到的 BTC = 转账金额 - 网络费
- 建议在页面提示用户

### 4. 后端依赖
前端的质押功能依赖后端 API：
- `/api/v1/auth/nonce` - 获取签名 nonce
- `/api/v1/auth/verify` - 验证签名
- `/api/v1/stake` - 创建质押记录

确保后端服务已启动！

---

## 🐛 常见问题

### Q1: 点击"质押"按钮没反应？
**检查**:
1. 浏览器控制台是否有错误
2. 是否已连接 Unisat 钱包
3. 质押数量是否 > 0
4. 后端服务是否运行

### Q2: Unisat 钱包未安装？
**解决**:
- Chrome: https://unisat.io/download
- 安装后刷新页面

### Q3: 交易失败？
**可能原因**:
- 余额不足（包括网络费）
- 平台地址配置错误
- BTC 网络拥堵
- Unisat 钱包问题

**解决**:
- 检查钱包余额
- 验证 `.env.local` 中的平台地址
- 等待网络恢复
- 重启钱包插件

### Q4: 后端返回 401 Unauthorized？
**原因**: JWT token 过期或无效

**解决**:
- 清除 localStorage：
  ```javascript
  localStorage.removeItem('jwt_token');
  ```
- 刷新页面重新认证

---

## 📊 质押状态说明

| 状态 | 说明 | 用户操作 |
|------|------|----------|
| `pending` | 等待 BTC 确认 | 等待（约10-60分钟） |
| `confirmed` | BTC 已确认（≥6个区块） | 可以查看收益 |
| `rejected` | 交易被拒绝 | 联系客服 |

---

## 🔄 完整交互流程图

```
用户操作                钱包插件              前端                后端               BTC链
   |                      |                   |                   |                   |
   |-- 点击"质押" -------->|                   |                   |                   |
   |                      |                   |                   |                   |
   |<--- 弹窗确认交易 ----|                   |                   |                   |
   |                      |                   |                   |                   |
   |-- 确认 ------------->|-- 广播交易 -------------------------------------->        |
   |                      |                   |                   |                   |
   |<--- 返回 txHash -----|                   |                   |                   |
   |                      |                   |                   |                   |
   |------- txHash ----------------------->   |                   |                   |
   |                      |                   |                   |                   |
   |                      |   (如果未登录)     |                   |                   |
   |                      |                   |-- getNonce() ---->|                   |
   |                      |                   |<-- nonce ---------|                   |
   |                      |<-- 请求签名 ------|                   |                   |
   |<--- 弹窗确认签名 ----|                   |                   |                   |
   |-- 确认 ------------->|                   |                   |                   |
   |<--- signature -------|                   |                   |                   |
   |------- signature ----------------------->|                   |                   |
   |                      |                   |-- verify() ------>|                   |
   |                      |                   |<-- JWT token -----|                   |
   |                      |                   |                   |                   |
   |                      |                   |-- createStake() ->|                   |
   |                      |                   |<-- stake_id ------|                   |
   |                      |                   |                   |                   |
   |<--- 成功提示 ---------------------------|                   |                   |
   |                      |                   |                   |                   |
   |                      |                   |   (后台监控)      |                   |
   |                      |                   |                   |-- 查询确认数 ---->|
   |                      |                   |                   |<-- confirmations -|
   |                      |                   |                   |                   |
   |                      |                   |   (≥6 确认后)      |                   |
   |                      |                   |                   |-- 更新状态 ----->  |
   |                      |                   |                   |   (confirmed)     |
```

---

## 🎯 下一步开发

### 待实现功能
- [ ] 实时刷新余额
- [ ] 质押历史页面
- [ ] 质押详情页面
- [ ] 取消待确认的质押
- [ ] WebSocket 实时通知
- [ ] 多语言支持

### 可选优化
- [ ] 支持更多 BTC 钱包（Xverse, Leather）
- [ ] Gas 费估算显示
- [ ] 交易记录导出
- [ ] 移动端适配

---

## 📞 技术支持

遇到问题？
1. 查看浏览器控制台错误
2. 检查后端日志
3. 查看本文档的常见问题
4. 联系开发团队
