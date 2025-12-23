# 钱包选择弹层功能说明

## ✅ 已实现功能

### 1. 多钱包支持
现在支持三种主流 BTC 钱包：
- **Unisat Wallet** 🟠 - 最受欢迎的比特币钱包
- **OKX Wallet** ⚫ - OKX 交易所的多链钱包
- **WizzWallet** 🔮 - 专业用户的高级比特币钱包

### 2. 智能弹层
- 点击"连接钱包"按钮 → 弹出钱包选择层
- 点击质押按钮（未连接时）→ 弹出钱包选择层
- 检测钱包是否已安装（显示"未安装"标签）
- 未安装的钱包点击后跳转下载页面

### 3. 自动重连
- 记住用户上次选择的钱包类型
- 页面刷新后自动重连上次使用的钱包
- 支持钱包账户切换监听

---

## 🎨 弹层UI特点

### 设计
- 黑色半透明背景遮罩
- 模糊效果（backdrop-blur）
- 卡片式钱包选项
- 悬停高亮效果（橙色边框）

### 交互
- 点击遮罩关闭弹层
- 右上角关闭按钮（X）
- 已安装钱包：显示右箭头 →
- 未安装钱包：显示下载图标 ↓

---

## 🔧 技术实现

### 文件结构
```
src/
├── hooks/
│   └── useBTCWallet.ts          # 多钱包支持的 Hook
├── components/
│   └── WalletSelectModal.tsx    # 钱包选择弹层组件
└── app/
    └── stake-action/
        └── page.tsx              # 质押页面（已集成）
```

### 核心逻辑

#### useBTCWallet Hook
```typescript
// 支持三种钱包类型
type WalletType = 'unisat' | 'okx' | 'wizz';

// 连接指定钱包
const connectWallet = async (type: WalletType) => {
  // 检查是否安装
  // 请求账户访问
  // 获取余额
  // 保存到 localStorage
}

// 检查钱包是否安装
const isWalletInstalled = (type: WalletType): boolean => {
  // 检查 window.unisat / window.okxwallet / window.wizz
}
```

#### WalletSelectModal 组件
```typescript
interface WalletSelectModalProps {
  isOpen: boolean;                              // 是否显示
  onClose: () => void;                          // 关闭回调
  onSelectWallet: (type: WalletType) => void;   // 选择钱包回调
  isWalletInstalled: (type: WalletType) => boolean; // 检查是否安装
}
```

---

## 📱 用户操作流程

### 场景 1：第一次使用（已安装 Unisat）
```
1. 用户访问质押页面
2. 输入质押数量：0.5 BTC
3. 点击"连接钱包并质押"按钮
   └─ 弹出钱包选择层
4. 看到三个选项：
   - Unisat Wallet ✓
   - OKX Wallet (未安装)
   - WizzWallet (未安装)
5. 点击 "Unisat Wallet"
   └─ Unisat 钱包弹窗请求授权
6. 用户在 Unisat 中点击"连接"
   └─ 弹层关闭
   └─ 页面显示钱包地址和余额
7. 再次点击"质押"按钮
   └─ 发起质押交易
```

### 场景 2：点击未安装的钱包
```
1. 用户点击"连接钱包"
2. 弹出钱包选择层
3. 点击 "OKX Wallet (未安装)"
   └─ 自动打开新标签页
   └─ 跳转到 https://www.okx.com/web3
4. 用户下载安装 OKX 钱包
5. 刷新页面，再次点击连接
6. 现在可以选择 OKX 钱包了
```

### 场景 3：刷新页面自动重连
```
1. 用户之前用 Unisat 连接过
2. 刷新页面
   └─ 自动检测 localStorage 中的 "selected_wallet_type"
   └─ 自动调用 Unisat 的 getAccounts()
   └─ 自动重连成功
3. 页面显示已连接状态
```

---

## 🐛 常见问题

### Q1: 弹层不显示？
**检查**:
- 浏览器控制台是否有 React 错误
- `showWalletModal` state 是否正确更新
- Modal 组件是否正确导入

### Q2: 钱包已安装但显示"未安装"？
**原因**: 钱包插件未注入 window 对象

**解决**:
1. 确认钱包插件已启用
2. 刷新页面
3. 检查钱包是否支持当前网站

### Q3: 点击钱包选项后无反应？
**检查**:
1. 浏览器控制台错误
2. 钱包是否锁定（需要解锁）
3. 是否拒绝了连接请求

### Q4: 切换钱包？
**方法**:
1. 点击右上角已连接的地址
2. 选择"断开连接"（或刷新页面）
3. 重新点击"连接钱包"
4. 选择不同的钱包

---

## 🎯 钱包特性对比

| 特性 | Unisat | OKX Wallet | WizzWallet |
|------|--------|------------|------------|
| 安装量 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ |
| BTC 原生 | ✅ | ✅ | ✅ |
| 多链支持 | ❌ | ✅ | ❌ |
| NFT 支持 | ✅ | ✅ | ✅ |
| 铭文支持 | ✅ | ✅ | ✅ |
| 闪电网络 | ❌ | ❌ | ✅ |
| 开源 | ❌ | ❌ | ✅ |

### 推荐选择
- **新手用户**: Unisat（最流行，生态最好）
- **多链用户**: OKX Wallet（支持 ETH、BTC、SOL 等）
- **高级用户**: WizzWallet（闪电网络、隐私功能）

---

## 🔒 安全提示

### 钱包安全
1. ✅ 只从官方渠道下载钱包
2. ✅ 保管好助记词（绝不分享）
3. ✅ 启用钱包密码锁
4. ✅ 定期备份钱包

### 连接安全
1. ✅ 确认网站 URL 正确
2. ✅ 查看钱包请求的权限
3. ✅ 测试网先测试
4. ✅ 小额测试后再大额操作

---

## 🚀 下一步开发

### 待实现功能
- [ ] 记住用户偏好（默认钱包）
- [ ] 显示钱包实际图标（替换 emoji）
- [ ] 钱包连接状态指示器
- [ ] 多账户切换支持
- [ ] 网络选择（主网/测试网）

### 可选优化
- [ ] 添加 MetaMask（BTC via Snap）
- [ ] 添加 Leather Wallet
- [ ] 添加 Xverse Wallet
- [ ] 钱包连接动画效果
- [ ] 深色/浅色主题切换

---

## 📞 技术细节

### 钱包检测逻辑
```typescript
// Unisat
window.unisat !== undefined

// OKX
window.okxwallet?.bitcoin !== undefined

// Wizz
window.wizz !== undefined
```

### localStorage 存储
```typescript
// 保存选择的钱包类型
localStorage.setItem('selected_wallet_type', 'unisat');

// 读取
const savedType = localStorage.getItem('selected_wallet_type');

// 清除（断开连接时）
localStorage.removeItem('selected_wallet_type');
```

### 钱包事件监听
```typescript
// 账户切换
wallet.on('accountsChanged', (accounts) => {
  // 更新当前账户
});

// 链切换（OKX 支持）
wallet.on('chainChanged', (chainId) => {
  // 刷新页面
});
```

---

## ✅ 测试清单

### 功能测试
- [ ] 打开钱包选择弹层
- [ ] 关闭弹层（点击遮罩）
- [ ] 关闭弹层（点击 X 按钮）
- [ ] 选择已安装的钱包
- [ ] 点击未安装的钱包（跳转下载）
- [ ] 连接成功后显示地址
- [ ] 显示余额
- [ ] 刷新页面自动重连
- [ ] 钱包账户切换
- [ ] 断开连接

### 兼容性测试
- [ ] Chrome + Unisat
- [ ] Chrome + OKX
- [ ] Chrome + Wizz
- [ ] Firefox（可能部分钱包不支持）
- [ ] Edge
- [ ] 移动端浏览器（有限支持）

---

**🎉 钱包选择功能已完全实现！**
