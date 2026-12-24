variable "environment" {
  description = "Environment name: dev or prod."
  type        = string
}

variable "project" {
  description = "Project name, used in resource names."
  type        = string
  default     = "howflowcanyougo"
}

variable "github_subject" {
  description = "The GitHub branch or environment that may deploy, in GitHub's subject format."
  type        = string
}

variable "force_destroy" {
  description = "Lets Terraform delete the bucket while it still has files in it. Never use this for prod."
  type        = bool
  default     = false
}

variable "cloudfront_enabled" {
  description = "Set to true once AWS Support has verified the account for CloudFront."
  type        = bool
  default     = false
}
