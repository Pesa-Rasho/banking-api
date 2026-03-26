#!/bin/bash

# Configuration
API_URL="http://localhost:5000/api"
USER_EMAIL="testuser@example.com"
USER_PASS="password123"

echo "--- 1. Register User ---"
REGISTER_RES=$(curl -s -X POST "$API_URL/auth/register" \
  -H "Content-Type: application/json" \
  -d "{\"name\": \"Test User\", \"email\": \"$USER_EMAIL\", \"password\": \"$USER_PASS\"}")
echo $REGISTER_RES

echo -e "\n--- 2. Login User ---"
LOGIN_RES=$(curl -s -X POST "$API_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d "{\"email\": \"$USER_EMAIL\", \"password\": \"$USER_PASS\"}")
TOKEN=$(echo $LOGIN_RES | grep -oP '(?<="token":")[^"]+')
echo "Token: $TOKEN"

echo -e "\n--- 3. Create Account 1 ---"
ACC1_RES=$(curl -s -X POST "$API_URL/accounts" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"accountNumber": "ACC123456"}')
echo $ACC1_RES
ACC1_ID=$(echo $ACC1_RES | grep -oP '(?<="_id":")[^"]+' | head -n 1)

echo -e "\n--- 4. Create Account 2 ---"
ACC2_RES=$(curl -s -X POST "$API_URL/accounts" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"accountNumber": "ACC654321"}')
echo $ACC2_RES

echo -e "\n--- 5. Deposit into Account 1 ---"
DEPOSIT_RES=$(curl -s -X POST "$API_URL/transactions/deposit" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"accountNumber": "ACC123456", "amount": 1000, "description": "Initial deposit"}')
echo $DEPOSIT_RES

echo -e "\n--- 6. Transfer from ACC1 to ACC2 ---"
TRANSFER_RES=$(curl -s -X POST "$API_URL/transactions/transfer" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"fromAccountNumber": "ACC123456", "toAccountNumber": "ACC654321", "amount": 250, "description": "Monthly savings"}')
echo $TRANSFER_RES

echo -e "\n--- 7. Get Transaction History for ACC1 ---"
HISTORY_RES=$(curl -s -X GET "$API_URL/transactions/history/ACC123456" \
  -H "Authorization: Bearer $TOKEN")
echo $HISTORY_RES

echo -e "\n--- 8. Get Final Account Details for ACC1 ---"
ACC_DETAILS=$(curl -s -X GET "$API_URL/accounts/$ACC1_ID" \
  -H "Authorization: Bearer $TOKEN")
echo $ACC_DETAILS
