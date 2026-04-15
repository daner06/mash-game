#!/usr/bin/env bash
set -euo pipefail

yarn build

if [[ -n "${MASH_S3_BUCKET:-}" && -n "${MASH_CLOUDFRONT_DISTRIBUTION_ID:-}" ]]; then
  BUCKET="$MASH_S3_BUCKET"
  DISTRIBUTION_ID="$MASH_CLOUDFRONT_DISTRIBUTION_ID"
else
  cd terraform
  terraform init -input=false
  BUCKET=$(terraform output -raw s3_bucket_name)
  DISTRIBUTION_ID=$(terraform output -raw cloudfront_distribution_id)
  cd ..
fi

aws s3 sync dist/ "s3://$BUCKET" \
  --delete \
  --exclude "index.html" \
  --cache-control "public, max-age=31536000, immutable"

aws s3 cp dist/index.html "s3://$BUCKET/index.html" \
  --cache-control "public, max-age=0, must-revalidate"

aws cloudfront create-invalidation \
  --distribution-id "$DISTRIBUTION_ID" \
  --paths "/*" \
  --output text

if [[ -n "${MASH_CLOUDFRONT_URL:-}" ]]; then
  echo "$MASH_CLOUDFRONT_URL"
else
  (cd terraform && terraform output -raw cloudfront_url) ||
    echo "(Set MASH_CLOUDFRONT_URL when terraform output is unavailable.)"
fi
