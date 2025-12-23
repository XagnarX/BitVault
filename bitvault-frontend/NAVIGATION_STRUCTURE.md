# 导航栏结构说明

## 🎯 最终方案

所有页面现在使用 **BTC 钱包 + 全局状态**，但根据页面类型使用不同的导航组件：

### 📋 两种导航组件

#### 1. **Header** - 通用导航（普通页面）
**使用的页面**：
- 首页 (`/`)
- Stake 介绍页 (`/stake`)  
- Finance 介绍页 (`/finance`)
- Subscribe 页面 (`/subscribe`)

**菜单内容**：
```
Logo | About Us | Stake | Miner RVBTC Financing | [Stake 按钮] | [Network] | [Wallet]
```

**特点**：
- ✅ 使用 BTC 钱包（`useBTCWallet`）
- ✅ 全局钱包状态（`useWalletModal`）
- ✅ 通用导航菜单
- ✅ 根据当前页面动态调整 Action 按钮

#### 2. **StakeNavigation** - 质押专用导航
**使用的页面**：
- Stake Action 页面 (`/stake-action`)
- Withdrawal 页面 (`/withdrawal`)
- History 页面 (`/history`)
- Stake Details 页面 (`/stake-details`)

**菜单内容**：
```
Logo | 质押 | 提现兑换 | 明细(交易记录/质押收益) | [Network] | [Wallet]
```

**特点**：
- ✅ 使用 BTC 钱包（`useBTCWallet`）
- ✅ 全局钱包状态（`useWalletModal`）
- ✅ 质押业务专用菜单
- ✅ 支持 Tab 高亮显示

## 🔧 技术实现

### Header 组件核心特性

```typescript
// BTC 钱包支持
const { account, balance, network, isConnected, disconnectWallet, formatAddress } = useBTCWallet();

// 全局钱包模态框
const { openModal } = useWalletModal();

// 导航菜单
<Link href="/about">About Us</Link>
<Link href="/stake">Stake</Link>
<Link href="/finance">Miner RVBTC Financing</Link>

// 动态 Action 按钮
/stake 页面 → "Stake" 按钮 → /stake-action
/finance 页面 → "RWA Finance" 按钮 → /rwa-finance
其他页面 → "Stake" 按钮 → /stake
```

### StakeNavigation 组件核心特性

```typescript
// BTC 钱包支持（同上）
const { account, balance, network, isConnected, disconnectWallet, formatAddress } = useBTCWallet();
const { openModal } = useWalletModal();

// 质押专用菜单
<Link href="/stake-action">质押</Link>
<Link href="/withdrawal">提现兑换</Link>
<div>明细
  <DropdownMenu>
    <Link href="/history">交易记录</Link>
    <Link href="/stake-details">质押收益</Link>
  </DropdownMenu>
</div>

// Tab 高亮
activeTab="stake" | "withdrawal" | "details"
```

## 📊 页面分布

### 使用 Header 的页面（4个）
| 页面路径 | 组件 | 菜单类型 | Action 按钮 |
|---------|------|---------|------------|
| `/` | Header | 通用 | Stake → /stake |
| `/stake` | Header | 通用 | Stake → /stake-action |
| `/finance` | Header | 通用 | RWA Finance → /rwa-finance |
| `/subscribe` | Header | 通用 | Stake → /stake |

### 使用 StakeNavigation 的页面（4个）
| 页面路径 | 组件 | 菜单类型 | Active Tab |
|---------|------|---------|------------|
| `/stake-action` | StakeNavigation | 质押 | stake |
| `/withdrawal` | StakeNavigation | 质押 | withdrawal |
| `/history` | StakeNavigation | 质押 | details |
| `/stake-details` | StakeNavigation | 质押 | details |

## 🎨 UI 一致性

两个组件的钱包功能**完全一致**：

### 未连接状态
```
[Connect Wallet] ← 橙色边框按钮
```

### 已连接状态
```
[🌐 BTC Mainnet] [● bc1q...xyz] ← 网络显示 + 绿色钱包按钮
```

### 下拉菜单
```
┌──────────────────────┐
│ 余额                 │
│ 0.12345678 BTC      │
├──────────────────────┤
│ 钱包地址 (点击复制)   │
│ bc1q...xyz          │
├──────────────────────┤
│ [🔌 断开钱包连接]    │
└──────────────────────┘
```

## 🔄 全局钱包系统

### 数据流
```
用户点击 Connect Wallet
  ↓
Header/StakeNavigation → openModal()
  ↓
GlobalWalletModal 显示
  ↓
用户选择钱包（Unisat/OKX/Wizz）
  ↓
useBTCWallet.connectWallet()
  ↓
localStorage 保存状态
  ↓
页面刷新（800ms 延迟）
  ↓
所有页面显示连接状态
```

### 状态共享
- ✅ 在任何页面连接钱包
- ✅ 状态在所有页面保持同步
- ✅ 刷新页面自动恢复连接
- ✅ 断开后所有页面立即更新

## 🔍 与之前的差异

### ❌ 旧方案（问题）
- Header 使用 ETH 钱包（`useWallet`）
- SubscribeHeader 使用 ETH 钱包
- 每个页面独立状态
- 不支持 BTC staking

### ✅ 新方案（解决）
- Header 使用 BTC 钱包（`useBTCWallet`）
- StakeNavigation 使用 BTC 钱包
- 全局共享状态
- 完整支持 BTC staking

## 📝 代码示例

### Header 使用方式
```tsx
// src/app/page.tsx
import Header from '@/components/Header';

export default function Home() {
  return (
    <div>
      <Header />  {/* 通用导航 + BTC 钱包 */}
      {/* ... */}
    </div>
  );
}
```

### StakeNavigation 使用方式
```tsx
// src/app/stake-action/page.tsx
import StakeNavigation from '@/components/StakeNavigation';

export default function StakeActionPage() {
  return (
    <div>
      <StakeNavigation activeTab="stake" />  {/* 质押导航 + BTC 钱包 */}
      {/* ... */}
    </div>
  );
}
```

## ✅ 验证

### 构建结果
```
✓ Compiled successfully
✓ Generating static pages (14/14)

所有 14 个页面构建成功
```

### 测试步骤
1. **普通页面**（首页、/stake、/finance）：
   - 看到 "About Us | Stake | Miner RVBTC Financing" 菜单
   - 点击 Connect Wallet → 选择钱包 → 连接成功
   - 导航栏显示网络信息
   
2. **质押页面**（/stake-action、/withdrawal、/history）：
   - 看到 "质押 | 提现兑换 | 明细" 菜单
   - 钱包状态与普通页面保持一致
   - 切换 Tab 时高亮正确显示

3. **全局状态验证**：
   - 在首页连接钱包
   - 切换到 /stake-action
   - 钱包仍然保持连接状态
   - 在 /stake-action 断开钱包
   - 返回首页，钱包已断开

## 🎉 总结

现在系统有两个导航组件，都使用相同的 BTC 钱包基础设施：

- **Header** - 适用于介绍性页面和通用页面
- **StakeNavigation** - 适用于质押业务页面

两者共享：
- ✅ BTC 钱包支持（Unisat、OKX、Wizz）
- ✅ 全局状态管理
- ✅ 网络显示
- ✅ 余额显示  
- ✅ 地址复制功能
- ✅ 页面刷新策略

用户体验统一，技术架构一致，菜单内容各有针对性！
