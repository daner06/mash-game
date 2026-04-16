# MASH Game

A browser-based MASH fortune teller built with Vue 3 + TypeScript + Vite.

## Development

```bash
yarn install
yarn dev
```

**AI Suggest** runs [WebLLM](https://webllm.mlc.ai/) in the browser (`Llama-3.2-1B-Instruct`): you need **WebGPU** (e.g. current Chrome/Edge). The first run downloads the model; without WebGPU or if generation fails, the app falls back to built-in random lists.

## Deploy to AWS

Static site on **S3 + CloudFront** (Terraform). Same split as the [langgraph backend](https://github.com/daner06/langgraph-agent-lambda-workflow/tree/main/backend): **admin** runs Terraform; **deployer** runs `deploy.sh` (build, S3 sync, CloudFront invalidation).

You need the [AWS CLI](https://aws.amazon.com/cli/), [Terraform](https://developer.hashicorp.com/terraform/install) ≥ 1.6, and `yarn`.

| Identity | Purpose | IAM |
|----------|---------|-----|
| **Admin** (or a dedicated Terraform user) | `terraform apply` in `terraform/` | Broad permissions, or `terraform/terraform-provision-iam-policy.example.json` |
| **Deployer** `cd-mash-game-deployer` | `./deploy.sh` only | `terraform/deployer-iam-policy.example.json` (replace `YOUR_ACCOUNT_ID`) |

Do **not** run `terraform apply` as `cd-mash-game-deployer`: that policy is too narrow (no `s3:GetBucketAcl` and no CloudFront/Terraform create permissions). Use an admin profile or a user with `terraform-provision-iam-policy.example.json` for Step 2.

### Step 1 — Create the deployer IAM user manually (once)

Terraform does not create this user (see the [backend README](https://github.com/daner06/langgraph-agent-lambda-workflow/blob/main/backend/README.md)).

1. **IAM → Users → Create user** — name: **`cd-mash-game-deployer`**
2. **Security credentials → Create access key** (CLI) — store the secret
3. **Permissions → Create inline policy** — paste `terraform/deployer-iam-policy.example.json` (set `YOUR_ACCOUNT_ID`; adjust the bucket name if you change `prefix` / `environment`)
4. In `~/.aws/credentials`, add a profile, e.g. `[cd-mash-game-deployer]`

### Step 2 — Provision infrastructure (admin)

Use credentials that can run Terraform (not the deployer user).

```bash
export AWS_PROFILE=your-admin-profile

cd terraform
terraform init
terraform apply -auto-approve
terraform output -raw cloudfront_url
cd ..
```

### Step 3 — Build and deploy (deployer)

From the **repository root**:

```bash
export AWS_PROFILE=mash-game-deployer
./deploy.sh
```
