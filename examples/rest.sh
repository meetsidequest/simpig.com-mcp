#!/usr/bin/env bash
set -euo pipefail

# 1. Search destinations (casual names like "bali" work)
curl -fsS "https://simpig.com/api/v1/catalog/destinations?currency=USD" | jq '.destinations[] | select(.slug == "japan")'

# 2. List live plans for Japan in USD
curl -fsS "https://simpig.com/api/v1/catalog/plans/japan?currency=USD" | jq '.plans[0:3] | map({productId, name, priceMinor, currency, durationDays})'

# 3. Start an order (uncomment and set PRODUCT_ID + EMAIL; nothing is charged until payUrl is paid)
# curl -fsS -X POST "https://simpig.com/api/v1/agent/orders" \
#   -H "Content-Type: application/json" \
#   -d '{"email":"traveller@example.com","productId":"<PRODUCT_ID>","qty":1,"currency":"USD"}' | jq .

# 4. Poll order status with the one-time orderToken returned by step 3
# curl -fsS "https://simpig.com/api/v1/agent/orders/<ORDER_REF>" \
#   -H "Authorization: Bearer <ORDER_TOKEN>" | jq .
