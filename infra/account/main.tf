# Things the whole AWS project shares. The website itself is in the folder above.

terraform {
  required_version = ">= 1.10"

  # Terraform's records live in S3. The lock file stops two people applying at once.
  backend "s3" {
    bucket       = "howflowcanyougo-tfstate-5a889af0103bcc9f01c91339a1"
    key          = "account/terraform.tfstate"
    region       = "us-east-2"
    encrypt      = true
    use_lockfile = true
  }

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }
}

provider "aws" {
  region = "us-east-2"

  default_tags {
    tags = {
      Project   = "howflowcanyougo"
      ManagedBy = "terraform"
    }
  }
}

variable "alert_email" {
  description = "Gets the budget alerts. Set it in terraform.tfvars, which git ignores, because this repo is public."
  type        = string
}

# --- Terraform state: a private, versioned bucket ---

resource "aws_s3_bucket" "state" {
  bucket_prefix = "howflowcanyougo-tfstate-"

  # Losing this bucket means Terraform forgets what it built.
  lifecycle {
    prevent_destroy = true
  }
}

resource "aws_s3_bucket_public_access_block" "state" {
  bucket = aws_s3_bucket.state.id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_versioning" "state" {
  bucket = aws_s3_bucket.state.id

  versioning_configuration {
    status = "Enabled"
  }
}

data "aws_iam_policy_document" "state" {
  statement {
    sid       = "DenyInsecureTransport"
    effect    = "Deny"
    actions   = ["s3:*"]
    resources = [aws_s3_bucket.state.arn, "${aws_s3_bucket.state.arn}/*"]

    principals {
      type        = "*"
      identifiers = ["*"]
    }

    condition {
      test     = "Bool"
      variable = "aws:SecureTransport"
      values   = ["false"]
    }
  }
}

resource "aws_s3_bucket_policy" "state" {
  bucket = aws_s3_bucket.state.id
  policy = data.aws_iam_policy_document.state.json

  depends_on = [aws_s3_bucket_public_access_block.state]
}

# --- GitHub sign-in: lets workflows get short-lived credentials, with no stored keys ---
# This grants nothing by itself. Each role decides which repo and branch it trusts.

resource "aws_iam_openid_connect_provider" "github" {
  url            = "https://token.actions.githubusercontent.com"
  client_id_list = ["sts.amazonaws.com"]
}

# --- Budget: email if a month's usage reaches, or is heading for, $5 ---

resource "aws_budgets_budget" "monthly" {
  name         = "monthly-usage"
  budget_type  = "COST"
  limit_amount = "5"
  limit_unit   = "USD"
  time_unit    = "MONTHLY"

  # Count usage before credits. Otherwise credits would hide it.
  cost_types {
    include_credit = false
  }

  dynamic "notification" {
    for_each = ["ACTUAL", "FORECASTED"]

    content {
      notification_type          = notification.value
      comparison_operator        = "GREATER_THAN"
      threshold                  = 100
      threshold_type             = "PERCENTAGE"
      subscriber_email_addresses = [var.alert_email]
    }
  }
}

output "state_bucket" {
  value = aws_s3_bucket.state.id
}
