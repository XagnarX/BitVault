#!/bin/bash

echo "======================================"
echo "JWT Token Generation & Validation Test"
echo "======================================"
echo ""

# 测试钱包地址
WALLET="bc1p62utmdayuygjacc426p9gu9hag0n6ptuxglfknx7gntclpuaxw3sqh9g20"
API_URL="http://localhost:10112/api/v1"

echo "📋 Step 1: Get Nonce"
echo "Wallet: $WALLET"
echo ""

NONCE_RESPONSE=$(curl -s -X POST "$API_URL/auth/nonce" \
  -H "Content-Type: application/json" \
  -d "{\"wallet_address\": \"$WALLET\"}")

echo "Response:"
echo "$NONCE_RESPONSE" | jq .
echo ""

# Extract nonce and message
NONCE=$(echo "$NONCE_RESPONSE" | jq -r '.data.nonce')
MESSAGE=$(echo "$NONCE_RESPONSE" | jq -r '.data.message')

echo "📝 Step 2: Verify Signature (Mock)"
echo "Nonce: $NONCE"
echo ""

# Mock signature (since we don't have real wallet)
MOCK_SIGNATURE="mock_signature_for_testing_$(date +%s)"

# Create JSON payload using jq to properly escape strings
VERIFY_PAYLOAD=$(jq -n \
  --arg wallet "$WALLET" \
  --arg sig "$MOCK_SIGNATURE" \
  --arg msg "$MESSAGE" \
  '{wallet_address: $wallet, signature: $sig, message: $msg}')

echo "Payload:"
echo "$VERIFY_PAYLOAD" | jq .
echo ""

VERIFY_RESPONSE=$(curl -s -X POST "$API_URL/auth/verify" \
  -H "Content-Type: application/json" \
  -d "$VERIFY_PAYLOAD")

echo "Response:"
echo "$VERIFY_RESPONSE" | jq .
echo ""

# Extract token and user_id
TOKEN=$(echo "$VERIFY_RESPONSE" | jq -r '.data.token')
USER_ID=$(echo "$VERIFY_RESPONSE" | jq -r '.data.user_id')

echo "🎯 Generated Token Info:"
echo "user_id: $USER_ID"
echo "Token: $TOKEN"
echo ""

echo "🔐 Step 3: Test Token with Protected Endpoint"
echo "Using token to fetch balance..."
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
echo "📊 Check backend logs for JWT generation and validation details:"
echo "tail -f ../logs/backend.log | grep JWT"
