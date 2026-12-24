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

# Credentials are never written here. Terraform uses your AWS CLI sign-in.
provider "aws" {
  region = var.aws_region

  default_tags {
    tags = {
      Project     = var.project
      Environment = var.environment
      ManagedBy   = "terraform"
    }
  }
}
