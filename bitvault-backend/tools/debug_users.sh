#!/bin/bash

echo "======================================"
echo "🔍 User State Debugging"
echo "======================================"
echo ""

API_URL="http://localhost:10112/api/v1"

# Test wallet addresses from .env
WALLET1="bc1p62utmdayuygjacc426p9gu9hag0n6ptuxglfknx7gntclpuaxw3sqh9g20"
WALLET2="tb1qw508d6qejxtdg4y5r3zarvary0c5xw7kxpjzsx"
WALLET3="0xNewTestWallet"

echo "📋 Step 1: Request nonce for preset wallet 1"
echo "Wallet: $WALLET1"
echo ""

NONCE1=$(curl -s -X POST "$API_URL/auth/nonce" \
  -H "Content-Type: application/json" \
  -d "{\"wallet_address\":\"$WALLET1\"}" | jq -r '.data.nonce')

echo "Nonce: $NONCE1"
echo ""

echo "📋 Step 2: Request nonce for preset wallet 2"
echo "Wallet: $WALLET2"
echo ""

NONCE2=$(curl -s -X POST "$API_URL/auth/nonce" \
  -H "Content-Type: application/json" \
  -d "{\"wallet_address\":\"$WALLET2\"}" | jq -r '.data.nonce')

echo "Nonce: $NONCE2"
echo ""

echo "📋 Step 3: Request nonce for NEW wallet (not in .env)"
echo "Wallet: $WALLET3"
echo ""

NONCE3=$(curl -s -X POST "$API_URL/auth/nonce" \
  -H "Content-Type: application/json" \
  -d "{\"wallet_address\":\"$WALLET3\"}" | jq -r '.data.nonce')

echo "Nonce: $NONCE3"
echo ""

echo "======================================"
echo "✅ Check backend logs to see user IDs:"
echo "tail -30 ../logs/backend.log | grep -E 'nonce|Initialized'"
echo "======================================"
