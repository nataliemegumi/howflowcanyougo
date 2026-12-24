# The prod site. Updates only after someone approves the deploy in GitHub.

terraform {
  required_version = ">= 1.10"

  # Terraform's records live in S3. The lock file stops two people applying at once.
  backend "s3" {
    bucket       = "howflowcanyougo-tfstate-5a889af0103bcc9f01c91339a1"
    key          = "site/prod/terraform.tfstate"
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
      Environment = "prod"
      ManagedBy   = "terraform"
    }
  }
}

module "site" {
  source = "../modules/site"

  environment = "prod"

  # Only jobs in the "production" GitHub environment may deploy. That environment must
  # require approval and allow only the main branch.
  # The numbers are permanent GitHub IDs, so a new repo that reuses this name can't get in.
  github_subject = "repo:nataliemegumi@44064504/howflowcanyougo@1509385376:environment:production"

  cloudfront_enabled = true
}

output "site" {
  value = module.site
}
