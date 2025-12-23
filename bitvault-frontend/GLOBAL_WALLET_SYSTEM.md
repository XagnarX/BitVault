# 全局钱包系统架构说明

## 🎯 功能概述

**钱包连接功能已全局化，所有页面共享同一个钱包连接状态。**

### 核心特性

✅ **全局状态共享** - 钱包连接状态在所有页面之间同步  
✅ **单一模态框** - 整个应用只有一个钱包选择模态框  
✅ **自动持久化** - 通过 localStorage 自动保存钱包状态  
✅ **页面刷新恢复** - 刷新页面后自动恢复钱包连接  
✅ **统一管理** - 所有钱包相关逻辑集中在全局 Provider 中

---

## 🏗️ 架构设计

### 系统架构图

```
┌─────────────────────────────────────────────────────┐
│                   RootLayout (app/layout.tsx)        │
│  ┌───────────────────────────────────────────────┐  │
│  │          Providers (components/Providers.tsx)  │  │
│  │  ┌─────────────────────────────────────────┐  │  │
│  │  │    WalletModalProvider (Context)        │  │  │
│  │  │  - isOpen: boolean                      │  │  │
│  │  │  - openModal()                          │  │  │
│  │  │  - closeModal()                         │  │  │
│  │  └─────────────────────────────────────────┘  │  │
│  │                                                 │  │
│  │  ┌─────────────────────────────────────────┐  │  │
│  │  │ All Pages (stake-action, withdrawal...) │  │  │
│  │  │  - 使用 useWalletModal() 打开模态框     │  │  │
│  │  │  - 使用 useBTCWallet() 获取钱包状态     │  │  │
│  │  └─────────────────────────────────────────┘  │  │
│  │                                                 │  │
│  │  ┌─────────────────────────────────────────┐  │  │
│  │  │   GlobalWalletModal (全局渲染)          │  │  │
│  │  │  - 监听 isOpen 状态                     │  │  │
│  │  │  - 处理钱包选择和连接                    │  │  │
│  │  └─────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
```

---

## 📂 文件结构

### 新增文件

```
bitvault-frontend/src/
├── hooks/
│   └── useWalletModal.tsx          # 全局模态框状态管理 (Context)
├── components/
│   ├── Providers.tsx                # 全局 Provider 包装器
│   └── GlobalWalletModal.tsx        # 全局钱包选择模态框
└── app/
    └── layout.tsx                   # 根布局 (已更新)
```

### 修改的文件

```
bitvault-frontend/src/
├── components/
│   └── StakeNavigation.tsx          # 移除 onWalletConnect prop，使用全局 hook
└── app/
    ├── stake-action/page.tsx        # 移除本地模态框
    ├── withdrawal/page.tsx          # 移除本地模态框
    ├── history/page.tsx             # 移除本地模态框
    └── stake-details/page.tsx       # 移除本地模态框
```

---

## 🔧 核心组件详解

### 1. useWalletModal Hook

**文件：** `src/hooks/useWalletModal.tsx`

**功能：** 提供全局模态框状态管理

```typescript
// Context Provider
export function WalletModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  
  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);
  
  return (
    <WalletModalContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
    </WalletModalContext.Provider>
  );
}

// Hook for consuming the context
export function useWalletModal() {
  const context = useContext(WalletModalContext);
  if (!context) {
    throw new Error('useWalletModal must be used within WalletModalProvider');
  }
  return context;
}
```

**使用方法：**
```typescript
const { openModal, closeModal, isOpen } = useWalletModal();

// 打开模态框
openModal();

// 关闭模态框
closeModal();
```

---

### 2. Providers 组件

**文件：** `src/components/Providers.tsx`

**功能：** 包装所有全局 Provider 和全局组件

```typescript
export default function Providers({ children }) {
  return (
    <WalletModalProvider>
      {children}
      <GlobalWalletModal />  {/* 全局渲染，所有页面共享 */}
    </WalletModalProvider>
  );
}
```

**为什么需要这个组件？**
- layout.tsx 是服务端组件，不能使用 'use client'
- Providers 是客户端组件，可以使用 Context 和 State
- 统一管理所有全局 Provider

---

### 3. GlobalWalletModal 组件

**文件：** `src/components/GlobalWalletModal.tsx`

**功能：** 全局唯一的钱包选择模态框

```typescript
export default function GlobalWalletModal() {
  const { connectWallet, isWalletInstalled } = useBTCWallet();
  const { isOpen, closeModal } = useWalletModal();

  const handleWalletSelect = async (walletType) => {
    closeModal();
    await connectWallet(walletType);
  };

  return (
    <WalletSelectModal
      isOpen={isOpen}
      onClose={closeModal}
      onSelectWallet={handleWalletSelect}
      isWalletInstalled={isWalletInstalled}
    />
  );
}
```

**特点：**
- 只在应用中渲染一次
- 监听全局的 isOpen 状态
- 处理钱包连接逻辑

---

### 4. StakeNavigation 更新

**文件：** `src/components/StakeNavigation.tsx`

**修改前：**
```typescript
interface StakeNavigationProps {
  activeTab?: 'stake' | 'withdrawal' | 'details';
  onWalletConnect?: (type: WalletType) => void;  // ❌ 需要父组件传递
  showTabs?: boolean;
}

const handleWalletClick = () => {
  if (isConnected) {
    setShowWalletMenu(!showWalletMenu);
  } else {
    onWalletConnect?.('unisat');  // ❌ 依赖父组件
  }
};
```

**修改后：**
```typescript
interface StakeNavigationProps {
  activeTab?: 'stake' | 'withdrawal' | 'details';
  showTabs?: boolean;
  // ✅ 移除 onWalletConnect
}

const { openModal } = useWalletModal();  // ✅ 使用全局 hook

const handleWalletClick = () => {
  if (isConnected) {
    setShowWalletMenu(!showWalletMenu);
  } else {
    openModal();  // ✅ 直接打开全局模态框
  }
};
```

---

## 📝 使用指南

### 在任何页面中打开钱包模态框

```typescript
'use client';

import { useWalletModal } from '@/hooks/useWalletModal';
import { useBTCWallet } from '@/hooks/useBTCWallet';

export default function MyPage() {
  const { openModal } = useWalletModal();
  const { isConnected, account, balance } = useBTCWallet();

  return (
    <div>
      {isConnected ? (
        <div>
          <p>已连接: {account}</p>
          <p>余额: {balance} BTC</p>
        </div>
      ) : (
        <button onClick={openModal}>
          连接钱包
        </button>
      )}
    </div>
  );
}
```

---

## 🔄 数据流

### 连接钱包流程

```
1. 用户点击"连接钱包"按钮
   ↓
2. 调用 openModal()
   ↓
3. 全局 Context 更新 isOpen = true
   ↓
4. GlobalWalletModal 检测到 isOpen 变化，显示模态框
   ↓
5. 用户选择钱包类型（Unisat/OKX/Wizz）
   ↓
6. 调用 connectWallet(walletType)
   ↓
7. useBTCWallet hook 处理连接逻辑
   ↓
8. 保存钱包信息到 state 和 localStorage
   ↓
9. 800ms 后刷新页面
   ↓
10. 页面重新加载，从 localStorage 恢复钱包状态
    ↓
11. 所有使用 useBTCWallet 的组件都能看到连接状态
```

### 状态共享机制

```
┌─────────────────────────────────────────┐
│         localStorage                     │
│  - selected_wallet_type: "unisat"       │
└─────────────────────────────────────────┘
              ↑         ↓
              保存      读取
              ↑         ↓
┌─────────────────────────────────────────┐
│       useBTCWallet Hook (State)         │
│  - account: "tb1q..."                   │
│  - balance: 0.12345678                  │
│  - network: "testnet"                   │
│  - isConnected: true                    │
└─────────────────────────────────────────┘
              ↑
              共享给所有页面
              ↓
┌──────────────┬──────────────┬────────────┐
│ stake-action │  withdrawal  │  history   │
│     page     │     page     │    page    │
└──────────────┴──────────────┴────────────┘
```

---

## ✅ 优势

### 1. 代码简化

**之前：每个页面都要重复写**
```typescript
// ❌ 每个页面都要写这些代码
const [showWalletModal, setShowWalletModal] = useState(false);
const { connectWallet, isWalletInstalled } = useBTCWallet();

const handleWalletSelect = async (walletType) => {
  setShowWalletModal(false);
  await connectWallet(walletType);
};

return (
  <>
    <StakeNavigation onWalletConnect={() => setShowWalletModal(true)} />
    <WalletSelectModal
      isOpen={showWalletModal}
      onClose={() => setShowWalletModal(false)}
      onSelectWallet={handleWalletSelect}
      isWalletInstalled={isWalletInstalled}
    />
  </>
);
```

**现在：只需要一行**
```typescript
// ✅ 所有页面只需要这一行
<StakeNavigation activeTab="stake" />
```

---

### 2. 状态一致性

**全局共享状态，避免不同步：**
- ✅ 在 stake-action 页面连接钱包
- ✅ 切换到 withdrawal 页面，自动显示连接状态
- ✅ 刷新任何页面，自动恢复钱包连接
- ✅ 断开钱包后，所有页面同步更新

---

### 3. 易于维护

**统一的钱包连接逻辑：**
- ✅ 只需要修改 GlobalWalletModal 一个地方
- ✅ 所有页面自动应用更新
- ✅ 减少代码重复，降低 bug 风险

---

## 🚀 测试方法

### 测试全局状态共享

```bash
# 1. 启动服务
npm --prefix bitvault-frontend run dev

# 2. 访问质押页面
http://localhost:3000/stake-action

# 3. 点击"连接钱包" → 选择钱包 → 授权

# 4. 等待页面刷新

# 5. 切换到其他页面
http://localhost:3000/withdrawal
http://localhost:3000/history
http://localhost:3000/stake-details

# 6. 验证
✅ 所有页面都显示钱包已连接
✅ 所有页面都显示正确的余额和网络
✅ 所有页面都能看到钱包地址

# 7. 断开钱包
点击任意页面的钱包地址 → 点击"断开钱包连接"

# 8. 验证
✅ 所有页面都恢复到未连接状态
```

---

### 测试页面刷新

```bash
# 1. 连接钱包（在任意页面）
点击"连接钱包" → 选择类型 → 授权

# 2. 刷新页面 (F5)

# 3. 验证
✅ 钱包状态自动恢复
✅ 余额和网络信息正确显示

# 4. 打开控制台查看日志
[useBTCWallet] Reconnecting - fetching balance...
[useBTCWallet] Reconnect balance info: {...}
[useBTCWallet] State updated - balance should be: 0.12345678
```

---

## 🎯 最佳实践

### 1. 使用全局 Hook

```typescript
// ✅ 正确：使用全局 hook
import { useWalletModal } from '@/hooks/useWalletModal';

const { openModal } = useWalletModal();
<button onClick={openModal}>连接钱包</button>

// ❌ 错误：创建本地状态
const [showModal, setShowModal] = useState(false);
<button onClick={() => setShowModal(true)}>连接钱包</button>
```

---

### 2. 只在需要时使用

```typescript
// ✅ 正确：只在用户点击时打开
<button onClick={openModal}>连接钱包</button>

// ❌ 错误：页面加载时自动打开
useEffect(() => {
  if (!isConnected) {
    openModal();  // 不要这样做！
  }
}, []);
```

---

### 3. 信任全局状态

```typescript
// ✅ 正确：使用 useBTCWallet 获取状态
const { isConnected, account, balance } = useBTCWallet();

// ❌ 错误：创建本地状态副本
const [localAccount, setLocalAccount] = useState(account);
```

---

## 📊 性能优化

### 避免重复渲染

全局 Provider 放在 layout.tsx 中，只初始化一次：
```typescript
// layout.tsx
<Providers>  {/* 只渲染一次 */}
  {children}  {/* 页面内容 */}
</Providers>
```

### 按需更新

只有使用 `useBTCWallet` 或 `useWalletModal` 的组件才会在状态变化时重新渲染。

---

## 🔒 安全性

### 1. Context 隔离

钱包模态框状态（isOpen）和钱包连接状态（account, balance）是分开的：
- `useWalletModal` - 只管理模态框显示/隐藏
- `useBTCWallet` - 管理钱包连接状态

### 2. 持久化安全

localStorage 只保存：
- `selected_wallet_type` - 钱包类型（unisat/okx/wizz）

**不保存敏感信息：**
- ❌ 私钥
- ❌ 助记词
- ❌ 签名

---

## 🎉 总结

**全局钱包系统的核心价值：**

1. ✅ **简化代码** - 每个页面只需一行代码
2. ✅ **统一管理** - 所有钱包逻辑集中管理
3. ✅ **状态同步** - 所有页面自动同步
4. ✅ **易于维护** - 修改一处，全局生效
5. ✅ **用户体验** - 无缝的跨页面体验

所有改动已编译通过，可以直接使用！🚀
