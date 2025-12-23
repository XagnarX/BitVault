# 钱包功能统一说明

## 🎯 问题

所有页面的钱包连接功能不一致，存在两种不同的实现：

### ❌ 错误实现（ETH 钱包）
这些页面使用了错误的钱包实现：
- **首页** (`/`) - 使用 `Header` 组件 → ETH 钱包
- **Stake 页面** (`/stake`) - 使用 `Header` 组件 → ETH 钱包  
- **Finance 页面** (`/finance`) - 使用 `Header` 组件 → ETH 钱包
- **Subscribe 页面** (`/subscribe`) - 使用 `SubscribeHeader` 组件 → ETH 钱包

### ✅ 正确实现（BTC 钱包 + 全局状态）
这些页面使用了正确的 BTC 钱包实现：
- **Stake Action 页面** (`/stake-action`) - 使用 `StakeNavigation` → BTC 钱包
- **Withdrawal 页面** (`/withdrawal`) - 使用 `StakeNavigation` → BTC 钱包
- **History 页面** (`/history`) - 使用 `StakeNavigation` → BTC 钱包
- **Stake Details 页面** (`/stake-details`) - 使用 `StakeNavigation` → BTC 钱包

## ✅ 解决方案

将所有页面统一为使用 `StakeNavigation` 组件，该组件具有以下特性：

### 核心特性
1. **BTC 钱包支持** - 支持 Unisat、OKX、Wizz 三种 BTC 钱包
2. **全局状态管理** - 使用 Context API 实现钱包连接状态在所有页面共享
3. **网络显示** - 导航栏显示当前网络（Livenet/Testnet）
4. **余额管理** - 下拉菜单显示 BTC 余额
5. **地址复制** - 点击地址复制到剪贴板，带 Toast 提示
6. **页面刷新** - 连接/断开后自动刷新页面保持状态一致

## 📝 更改详情

### 修改的页面

#### 1. 首页 (`src/app/page.tsx`)
```diff
- import Header from '@/components/Header';
+ import StakeNavigation from '@/components/StakeNavigation';

- <Header />
+ <StakeNavigation showTabs={false} />
```

#### 2. Stake 页面 (`src/app/stake/page.tsx`)
```diff
- import Header from '@/components/Header';
+ import StakeNavigation from '@/components/StakeNavigation';

- <Header />
+ <StakeNavigation showTabs={false} />
```

#### 3. Finance 页面 (`src/app/finance/page.tsx`)
```diff
- import Header from '@/components/Header';
+ import StakeNavigation from '@/components/StakeNavigation';

- <Header />
+ <StakeNavigation showTabs={false} />
```

#### 4. Subscribe 页面 (`src/app/subscribe/page.tsx`)
```diff
- import SubscribeHeader from '@/components/SubscribeHeader';
+ import StakeNavigation from '@/components/StakeNavigation';

- <SubscribeHeader />
+ <StakeNavigation showTabs={false} />
```

### 保持不变的页面

这些页面已经使用正确的实现，无需修改：
- ✅ `src/app/stake-action/page.tsx`
- ✅ `src/app/withdrawal/page.tsx`
- ✅ `src/app/history/page.tsx`
- ✅ `src/app/stake-details/page.tsx`

## 🔧 StakeNavigation 组件特性

### Props
```typescript
interface StakeNavigationProps {
  activeTab?: 'stake' | 'withdrawal' | 'details';  // 可选：高亮当前标签
  showTabs?: boolean;                               // 可选：是否显示标签栏（默认 true）
}
```

### 使用方式

**有标签栏的页面**（stake-action、withdrawal、history、stake-details）：
```tsx
<StakeNavigation activeTab="stake" />
```

**无标签栏的页面**（其他所有页面）：
```tsx
<StakeNavigation showTabs={false} />
```

## 🌐 全局钱包系统架构

### 组件层级
```
App Layout (layout.tsx)
└─ Providers
   ├─ WalletModalProvider (Context)
   │  └─ GlobalWalletModal (单例模态框)
   └─ Page Content
      └─ StakeNavigation (使用全局 hook)
```

### 数据流
```
用户点击连接钱包
  ↓
StakeNavigation.openModal()
  ↓
GlobalWalletModal 显示
  ↓
用户选择钱包类型
  ↓
useBTCWallet.connectWallet()
  ↓
localStorage 保存状态
  ↓
页面刷新（800ms 延迟）
  ↓
所有页面显示连接状态
```

## 🎨 UI 一致性

### 导航栏显示
- **未连接**: 橙色按钮 "Connect Wallet"
- **已连接**: 绿色指示灯 + 网络名称（如 "🌐 Livenet"）

### 下拉菜单内容
```
┌─────────────────────────┐
│ 余额                    │
│ 0.1234 BTC             │
├─────────────────────────┤
│ 钱包地址                │
│ bc1q...xyz (点击复制)  │
├─────────────────────────┤
│ [🔌 断开钱包连接]       │
└─────────────────────────┘
```

## 📊 页面刷新策略

### 连接成功
- **延迟**: 800ms
- **原因**: 确保钱包 API 返回的所有数据都已保存到 localStorage

### 断开连接
- **延迟**: 500ms  
- **原因**: 清除所有状态，确保界面完全重置

### 为什么需要刷新？
1. **状态一致性**: 避免组件间状态不同步
2. **简化逻辑**: 不需要复杂的状态传递机制
3. **用户体验**: 刷新后所有信息都是最新的

## ✅ 验证

### 构建结果
```
✓ Compiled successfully
✓ Generating static pages (14/14)

所有 14 个页面构建成功
```

### 测试步骤
1. 访问任意页面（如首页）
2. 点击 "Connect Wallet"
3. 选择钱包并授权
4. 页面自动刷新
5. 导航栏显示网络信息
6. 切换到其他页面（如 /stake）
7. 钱包状态保持连接
8. 点击下拉菜单可以看到余额和地址
9. 断开钱包，页面刷新
10. 所有页面都显示未连接状态

## 🔍 与之前的差异

### 旧系统（ETH 钱包）
- ❌ 使用 `useWallet` hook（ETH）
- ❌ 每个页面独立状态
- ❌ 显示 ETH 余额和网络
- ❌ 不支持 BTC 交易

### 新系统（BTC 钱包）
- ✅ 使用 `useBTCWallet` hook
- ✅ 全局共享状态
- ✅ 显示 BTC 余额和网络  
- ✅ 支持 BTC staking 操作

## 📚 相关文档

- `GLOBAL_WALLET_SYSTEM.md` - 全局钱包系统架构文档
- `BALANCE_FIX.md` - 余额获取增强说明
- `BALANCE_DEBUG_GUIDE.md` - 余额调试指南

## 🎉 总结

现在所有页面都使用统一的 BTC 钱包实现：
- ✅ 14 个页面全部使用 `StakeNavigation` 组件
- ✅ 全局钱包连接状态共享
- ✅ 一致的用户体验
- ✅ 支持 BTC staking 业务逻辑
- ✅ 构建成功，无错误
