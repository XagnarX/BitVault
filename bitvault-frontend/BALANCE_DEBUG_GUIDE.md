# 余额获取调试指南

## 🔍 问题排查步骤

### 第 1 步：打开浏览器控制台

```
Chrome/Edge: F12 或 右键 → 检查 → Console
Safari: Option+Command+C
Firefox: F12 → 控制台
```

---

### 第 2 步：清空缓存并重新加载

```
1. Ctrl+Shift+Delete (Windows) 或 Command+Shift+Delete (Mac)
2. 选择"缓存的图片和文件"
3. 点击"清除数据"
4. 刷新页面 (F5)
```

---

### 第 3 步：连接钱包并查看日志

**点击"连接钱包" → 选择钱包类型 → 授权**

**应该看到以下日志（按顺序）：**

```
✅ 正常日志：
[useBTCWallet] Fetching balance...
[useBTCWallet] Balance info: { total: 12345678, confirmed: 12345678, unconfirmed: 0 }
[useBTCWallet] Balance total: 12345678
[useBTCWallet] Balance confirmed: 12345678
[useBTCWallet] Balance unconfirmed: 0
[useBTCWallet] Calculated BTC balance: 0.12345678
✅ unisat wallet connected: tb1q...
📊 Balance: 0.12345678 BTC
🌐 Network: testnet
🔄 Refreshing page...
```

---

### 第 4 步：检查可能的错误

#### 错误 1: balanceInfo 为 undefined

```
❌ 错误日志：
[useBTCWallet] Balance info: undefined
[useBTCWallet] Balance total: undefined
```

**原因：钱包 API 调用失败**

**解决方案：**
1. 确认钱包插件已安装并启用
2. 检查钱包是否正确连接
3. 尝试断开重连钱包

---

#### 错误 2: balanceInfo.total 为 undefined

```
❌ 错误日志：
[useBTCWallet] Balance info: { confirmed: 12345678 }
[useBTCWallet] Balance total: undefined
```

**原因：不同钱包返回的数据结构不同**

**可能的数据结构：**
- Unisat: `{ total, confirmed, unconfirmed }`
- OKX: `{ confirmed, unconfirmed }` (没有 total)
- Wizz: `{ available, pending }`

**解决方案：**
查看控制台日志中的 `Balance info` 完整输出，然后告诉我具体的结构。

---

#### 错误 3: 余额为 0

```
✅ 日志正常：
[useBTCWallet] Calculated BTC balance: 0
📊 Balance: 0 BTC
```

**原因：钱包真的没有余额**

**解决方案：**
1. 检查钱包地址是否正确
2. 使用区块链浏览器查询余额
   - 主网: https://blockstream.info/address/你的地址
   - 测试网: https://blockstream.info/testnet/address/你的地址
3. 如果是测试网，获取测试币：
   - https://testnet-faucet.mempool.co/
   - https://coinfaucet.eu/en/btc-testnet/

---

#### 错误 4: 页面刷新后余额消失

```
❌ 问题：
连接时看到余额，刷新后变成 0.0000 BTC
```

**原因：localStorage 保存的钱包类型丢失**

**排查步骤：**
1. F12 → Application/应用 → Local Storage
2. 查看是否有 `selected_wallet_type` 字段
3. 值应该是 `unisat`、`okx` 或 `wizz`

**解决方案：**
如果没有这个字段，说明 localStorage 保存失败。可能是：
- 浏览器隐私模式
- 浏览器禁用了 Cookie/Storage
- 插件冲突

---

### 第 5 步：检查网络显示

**应该看到：**
```
[useBTCWallet] Detected network: testnet
或
[useBTCWallet] Detected network: livenet
```

**如果看到：**
```
Network detection not supported, assuming livenet
```

说明你的钱包不支持网络检测，这是正常的。

---

### 第 6 步：检查组件状态

**刷新页面后，应该看到：**
```
[useBTCWallet] Reconnecting - fetching balance...
[useBTCWallet] Reconnect balance info: {...}
[useBTCWallet] Reconnect BTC balance: 0.12345678
[useBTCWallet] State updated - balance should be: 0.12345678
[StakeNavigation] Wallet state updated: { isConnected: true, account: "tb1q...", balance: 0.12345678, network: "testnet" }
```

**如果看到 balance: null 或 balance: 0：**

说明状态没有正确更新，需要进一步调试。

---

## 🐛 常见问题汇总

### Q1: 为什么连接后看到余额，刷新就没了？

**A1:** 检查以下几点：

1. 打开控制台，看刷新后是否有 `[useBTCWallet] Reconnecting` 日志
2. 检查 localStorage 是否保存了 `selected_wallet_type`
3. 确认钱包插件没有被禁用

---

### Q2: 控制台显示余额正确，但页面显示 0.0000 BTC

**A2:** 说明状态传递有问题

**排查：**
1. 查看 `[StakeNavigation] Wallet state updated` 日志
2. 检查 balance 字段的值
3. 如果 balance 为 null，说明 useBTCWallet 返回值有问题

---

### Q3: 不同钱包余额格式不同怎么办？

**A3:** 目前代码只支持 `balanceInfo.total` 格式

**如果你的钱包返回：**
```javascript
// OKX 可能返回
{ confirmed: 12345678, unconfirmed: 0 }

// Wizz 可能返回  
{ available: 12345678, pending: 0 }
```

**需要修改代码：**
```typescript
// 在 useBTCWallet.ts 中修改
const balance = (balanceInfo.total || balanceInfo.confirmed || balanceInfo.available || 0) / 100000000;
```

---

### Q4: 测试网余额为 0，怎么获取测试币？

**A4:** 访问以下水龙头：

**推荐（快）：**
- https://testnet-faucet.mempool.co/
- https://coinfaucet.eu/en/btc-testnet/

**备选：**
- https://testnet.help/en/btcfaucet/testnet
- https://bitcoinfaucet.uo1.net/

**步骤：**
1. 复制你的测试网地址（tb1q... 开头）
2. 粘贴到水龙头网站
3. 完成验证码
4. 等待 10-30 分钟确认

---

## 📊 完整调试日志示例

### ✅ 正常连接的完整日志

```
[useBTCWallet] Fetching balance...
[useBTCWallet] Balance info: {
  "total": 12345678,
  "confirmed": 12345678,
  "unconfirmed": 0
}
[useBTCWallet] Balance total: 12345678
[useBTCWallet] Balance confirmed: 12345678
[useBTCWallet] Balance unconfirmed: 0
[useBTCWallet] Calculated BTC balance: 0.12345678
[useBTCWallet] Detected network: testnet
✅ unisat wallet connected: tb1qw508d6qejxtdg4y5r3zarvary0c5xw7kxpjzsx
📊 Balance: 0.12345678 BTC
🌐 Network: testnet
🔄 Refreshing page...

--- 页面刷新后 ---

[useBTCWallet] Reconnecting - fetching balance...
[useBTCWallet] Reconnect balance info: {
  "total": 12345678,
  "confirmed": 12345678,
  "unconfirmed": 0
}
[useBTCWallet] Reconnect BTC balance: 0.12345678
[useBTCWallet] Detected network: testnet
[useBTCWallet] State updated - balance should be: 0.12345678
[StakeNavigation] Wallet state updated: {
  "isConnected": true,
  "account": "tb1qw508d6qejxtdg4y5r3zarvary0c5xw7kxpjzsx",
  "balance": 0.12345678,
  "network": "testnet"
}
```

---

## 🚀 下一步

**请执行以下操作并告诉我结果：**

1. ✅ 清空浏览器缓存
2. ✅ 打开控制台（F12）
3. ✅ 访问 http://localhost:3000/stake-action
4. ✅ 点击"连接钱包"
5. ✅ 复制控制台的**完整日志**发给我

**特别注意：**
- 复制从 `[useBTCWallet] Fetching balance...` 开始的所有日志
- 包括刷新后的日志
- 包括任何错误信息（红色文字）

---

## 📞 需要帮助？

**提供以下信息可以更快解决问题：**

1. 使用的钱包类型（Unisat/OKX/Wizz）
2. 网络类型（主网/测试网）
3. 完整的控制台日志
4. localStorage 中的 `selected_wallet_type` 值
5. 浏览器类型和版本
