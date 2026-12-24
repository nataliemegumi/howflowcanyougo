# The dev site. Updates on every push to main.

terraform {
  required_version = ">= 1.10"

  # Terraform's records live in S3. The lock file stops two people applying at once.
  backend "s3" {
    bucket       = "howflowcanyougo-tfstate-5a889af0103bcc9f01c91339a1"
    key          = "site/dev/terraform.tfstate"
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
      Project     = "howflowcanyougo"
      Environment = "dev"
      ManagedBy   = "terraform"
    }
  }
}

module "site" {
  source = "../modules/site"

  environment = "dev"

  # Only the main branch may deploy.
  # The numbers are permanent GitHub IDs, so a new repo that reuses this name can't get in.
  github_subject = "repo:nataliemegumi@44064504/howflowcanyougo@1509385376:ref:refs/heads/main"

  force_destroy = true

  cloudfront_enabled = true
}

output "site" {
  value = module.site
}

# These were created before the shared module existed. This tells Terraform they moved,
# so it keeps them instead of making new ones.
moved {
  from = aws_s3_bucket.site
  to   = module.site.aws_s3_bucket.site
}

moved {
  from = aws_s3_bucket_public_access_block.site
  to   = module.site.aws_s3_bucket_public_access_block.site
}

moved {
  from = aws_s3_bucket_versioning.site
  to   = module.site.aws_s3_bucket_versioning.site
}

moved {
  from = aws_s3_bucket_policy.site
  to   = module.site.aws_s3_bucket_policy.site
}

moved {
  from = aws_cloudfront_origin_access_control.site
  to   = module.site.aws_cloudfront_origin_access_control.site
}

moved {
  from = aws_iam_role.deploy
  to   = module.site.aws_iam_role.deploy
}

moved {
  from = aws_iam_role_policy.deploy
  to   = module.site.aws_iam_role_policy.deploy
}
