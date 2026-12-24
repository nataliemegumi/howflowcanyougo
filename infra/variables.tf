variable "aws_region" {
  description = "Region for the S3 bucket. CloudFront itself is global."
  type        = string
  default     = "us-east-2"
}

variable "project" {
  description = "Project name, used in resource names and tags."
  type        = string
  default     = "howflowcanyougo"
}

variable "environment" {
  description = "Environment name, such as dev or prod."
  type        = string
  default     = "dev"
}

variable "cloudfront_enabled" {
  description = "Set to true once AWS Support has verified the account for CloudFront."
  type        = bool
  default     = false
}
