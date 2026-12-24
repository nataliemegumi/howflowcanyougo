output "site_url" {
  description = "Public address of the site."
  value       = "https://${aws_cloudfront_distribution.site.domain_name}"
}

output "bucket_name" {
  description = "Bucket to upload the site files to."
  value       = aws_s3_bucket.site.id
}

output "distribution_id" {
  description = "Needed to clear the CloudFront cache after an upload."
  value       = aws_cloudfront_distribution.site.id
}
