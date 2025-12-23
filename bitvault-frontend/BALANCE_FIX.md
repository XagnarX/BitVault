# 余额获取增强说明

## 🔧 问题分析

之前的代码假设所有钱包的 `getBalance()` API 都返回相同格式：
```typescript
balanceInfo.total  // 假设这个字段总是存在
```

但实际上不同钱包可能返回不同的数据结构：
- **Unisat**: `{ total: number, confirmed: number, unconfirmed: number }`
- **OKX**: 可能直接返回数字，或使用不同的字段名
- **Wizz**: 可能有自己的格式

## ✅ 解决方案

添加了智能余额解析函数 `parseBalance()`，支持多种格式：

### 支持的格式

1. **直接数字格式**
   ```typescript
   12345678  // satoshis → 0.12345678 BTC
   ```

2. **对象格式 - total 字段**
   ```typescript
   { total: 12345678 }  // → 0.12345678 BTC
   ```

3. **对象格式 - confirmed 字段**
   ```typescript
   { confirmed: 12345678, unconfirmed: 0 }  // → 0.12345678 BTC
   ```

4. **对象格式 - balance 字段**
   ```typescript
   { balance: 12345678 }  // → 0.12345678 BTC
   ```

5. **对象格式 - amount 字段**
   ```typescript
   { amount: 12345678 }  // → 0.12345678 BTC
   ```

6. **组合格式**
   ```typescript
   { confirmed: 10000000, unconfirmed: 2345678 }  // → 0.12345678 BTC (自动求和)
   ```

## 🔍 调试信息

新代码会输出非常详细的日志，请打开浏览器控制台查看：

```
[parseBalance] Raw balance info: {...}
[parseBalance] Type of balance info: object
[parseBalance] Extracted satoshis: 12345678
[parseBalance] Converted to BTC: 0.12345678
[useBTCWallet] ✅ Successfully parsed balance: 0.12345678 BTC
```

## 🧪 测试步骤

1. **清除缓存并刷新**
   ```bash
   # 清除浏览器缓存或使用无痕模式
   ```

2. **连接钱包**
   - 点击 "Connect Wallet"
   - 选择你的钱包（Unisat/OKX/Wizz）
   - 授权连接

3. **查看控制台**
   - 打开浏览器开发者工具（F12）
   - 切换到 Console 标签
   - 查找 `[parseBalance]` 开头的日志

## 📋 如果问题依然存在

请在控制台中找到这些日志并提供截图：

1. **原始余额信息**
   ```
   [parseBalance] Raw balance info: {...}
   ```
   
2. **解析结果**
   ```
   [useBTCWallet] ✅ Successfully parsed balance: X BTC
   ```
   或
   ```
   [useBTCWallet] ❌ Failed to parse balance
   ```

3. **使用的钱包类型**
   ```
   ✅ unisat wallet connected: bc1q...
   ```

## 🔄 页面刷新逻辑

连接成功后：
- **800ms 延迟** 后自动刷新页面
- 确保所有状态正确加载
- 余额数据会在刷新后重新获取

断开连接后：
- **500ms 延迟** 后自动刷新页面
- 清除所有钱包状态

## 💡 技术细节

### parseBalance 函数逻辑

```typescript
parseBalance(balanceInfo) {
  // 1. 检查是否是直接数字
  if (typeof balanceInfo === 'number') → convert to BTC
  
  // 2. 检查是否是对象
  if (typeof balanceInfo === 'object') {
    // 2a. 尝试多个字段名（优先级顺序）
    satoshis = balanceInfo.total 
            ?? balanceInfo.confirmed 
            ?? balanceInfo.balance 
            ?? balanceInfo.amount
    
    // 2b. 如果找到数字，转换为BTC
    if (typeof satoshis === 'number') → convert to BTC
    
    // 2c. 如果有confirmed和unconfirmed，求和
    if (has both) → (confirmed + unconfirmed) / 100000000
  }
  
  // 3. 无法解析
  return null → throw error
}
```

### 错误处理

- 如果 `parseBalance()` 返回 `null`，会抛出错误
- 用户会看到错误提示
- 不会设置错误的余额值（避免显示 0.0000 或 NaN）

## 📊 预期结果

连接成功后，你应该看到：
```
✅ unisat wallet connected: bc1q...
📊 Balance: 0.12345678 BTC
🌐 Network: livenet
🔄 Refreshing page...
```

页面刷新后，导航栏的下拉菜单中应该显示正确的余额。
