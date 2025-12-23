// 在浏览器控制台运行这个脚本来检查 token 状态

console.log('=== Token 诊断信息 ===');

// 1. 检查 localStorage
const token = localStorage.getItem('jwt_token');
const walletAddress = localStorage.getItem('wallet_address');
const walletType = localStorage.getItem('selected_wallet_type');

console.log('📦 localStorage 数据:');
console.log('  wallet_type:', walletType);
console.log('  wallet_address:', walletAddress);
console.log('  token exists:', !!token);

if (token) {
  // 2. 解码 token
  try {
    const parts = token.split('.');
    const payload = JSON.parse(atob(parts[1]));

    console.log('\n🔐 Token 信息:');
    console.log('  user_id:', payload.user_id);
    console.log('  wallet_address:', payload.wallet_address);

    // 3. 检查时间
    const issuedAt = new Date(payload.iat * 1000);
    const expiresAt = new Date(payload.exp * 1000);
    const now = new Date();

    console.log('\n⏰ Token 时间:');
    console.log('  签发时间:', issuedAt.toLocaleString());
    console.log('  过期时间:', expiresAt.toLocaleString());
    console.log('  当前时间:', now.toLocaleString());
    console.log('  是否过期:', now > expiresAt);

    // 4. 判断是新 token 还是旧 token
    const tokenAge = (now - issuedAt) / 1000 / 60; // 分钟
    console.log('  Token 年龄:', Math.floor(tokenAge), '分钟');

    if (payload.user_id === 1) {
      console.log('\n✅ 这是新 token (user_id=1, 预设用户)');
    } else if (payload.user_id === 3) {
      console.log('\n❌ 这是旧 token (user_id=3, 动态创建的用户)');
      console.log('   建议: 断开钱包连接重新登录');
    } else {
      console.log('\n⚠️ 未知的 user_id:', payload.user_id);
    }

    // 5. 测试 API
    console.log('\n🧪 测试 API 调用...');
    fetch('https://bvb.vip.cpolar.cn/api/v1/stake/balance', {
      headers: {
        'Authorization': 'Bearer ' + token
      }
    })
    .then(r => r.json())
    .then(data => {
      console.log('API 响应:', data);
      if (data.code === 0) {
        console.log('✅ API 调用成功! vBTC 余额:', data.data.balance);
      } else {
        console.log('❌ API 调用失败:', data.message);
      }
    })
    .catch(err => {
      console.log('❌ API 调用错误:', err.message);
    });

  } catch (e) {
    console.error('❌ Token 解析失败:', e);
  }
} else {
  console.log('\n❌ 没有找到 token，需要登录');
}

console.log('\n=== 诊断完成 ===');
