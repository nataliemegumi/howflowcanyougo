output "site_url" {
  description = "Public address of the site. Empty until CloudFront is on."
  value       = one([for d in aws_cloudfront_distribution.site : "https://${d.domain_name}"])
}

output "bucket_name" {
  description = "Bucket to upload the site files to."
  value       = aws_s3_bucket.site.id
}

output "distribution_id" {
  description = "Needed to clear the CloudFront cache after an upload."
  value       = one(aws_cloudfront_distribution.site[*].id)
}
