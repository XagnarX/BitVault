#!/bin/bash

echo "======================================"
echo "🔐 Simplified Auth Flow Test"
echo "======================================"
echo ""

API_URL="http://localhost:10112/api/v1"
WALLET="bc1p62utmdayuygjacc426p9gu9hag0n6ptuxglfknx7gntclpuaxw3sqh9g20"

echo "📋 Step 1: Get Fixed Message"
echo ""

MESSAGE_RESPONSE=$(curl -s -X GET "$API_URL/auth/message")
echo "Response:"
echo "$MESSAGE_RESPONSE" | jq .
echo ""

MESSAGE=$(echo "$MESSAGE_RESPONSE" | jq -r '.data.message')
echo "📝 Message to sign:"
echo "$MESSAGE"
echo ""

echo "📝 Step 2: Login with Wallet (Mock Signature)"
echo "Wallet: $WALLET"
echo ""

# Mock signature (since we don't have real wallet)
MOCK_SIGNATURE="mock_signature_$(date +%s)"

LOGIN_RESPONSE=$(curl -s -X POST "$API_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d "{\"wallet_address\":\"$WALLET\",\"signature\":\"$MOCK_SIGNATURE\"}")

echo "Response:"
echo "$LOGIN_RESPONSE" | jq .
echo ""

# Extract token and user_id
TOKEN=$(echo "$LOGIN_RESPONSE" | jq -r '.data.token')
USER_ID=$(echo "$LOGIN_RESPONSE" | jq -r '.data.user_id')

echo "🎯 Login Result:"
echo "user_id: $USER_ID"
echo "Token: $TOKEN"
echo ""

echo "🔐 Step 3: Test Token with Protected Endpoint"
echo "Fetching balance..."
echo ""

BALANCE_RESPONSE=$(curl -s -X GET "$API_URL/stake/balance" \
  -H "Authorization: Bearer $TOKEN")

echo "Response:"
echo "$BALANCE_RESPONSE" | jq .
echo ""

echo "======================================"
echo "✅ Test Complete!"
echo "======================================"
echo ""
echo "📊 Check backend logs:"
echo "tail -30 ../logs/backend.log | grep -E 'authenticated|JWT'"
