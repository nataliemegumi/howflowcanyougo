# --- Deploy role: lets GitHub Actions update this site's files, and nothing else ---

locals {
  # GitHub's subject format for repos created after July 15, 2026. The numbers are
  # permanent IDs, so a new repo that reuses this name can't get in.
  github_subject = "repo:nataliemegumi@44064504/howflowcanyougo@1509385376:ref:refs/heads/main"
}

data "aws_iam_policy_document" "deploy_trust" {
  statement {
    actions = ["sts:AssumeRoleWithWebIdentity"]

    # The sign-in provider is created in infra/account.
    principals {
      type        = "Federated"
      identifiers = ["arn:aws:iam::${data.aws_caller_identity.current.account_id}:oidc-provider/token.actions.githubusercontent.com"]
    }

    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:aud"
      values   = ["sts.amazonaws.com"]
    }

    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:sub"
      values   = [local.github_subject]
    }
  }
}

data "aws_iam_policy_document" "deploy" {
  statement {
    sid       = "ListSiteBucket"
    actions   = ["s3:ListBucket"]
    resources = [aws_s3_bucket.site.arn]
  }

  statement {
    sid       = "UpdateSiteFiles"
    actions   = ["s3:PutObject", "s3:DeleteObject"]
    resources = ["${aws_s3_bucket.site.arn}/*"]
  }

  dynamic "statement" {
    for_each = aws_cloudfront_distribution.site

    content {
      sid       = "ClearSiteCache"
      actions   = ["cloudfront:CreateInvalidation"]
      resources = [statement.value.arn]
    }
  }
}

resource "aws_iam_role" "deploy" {
  name                 = "${local.name}-github-deploy"
  description          = "Used by GitHub Actions to update the website files"
  assume_role_policy   = data.aws_iam_policy_document.deploy_trust.json
  max_session_duration = 3600
}

resource "aws_iam_role_policy" "deploy" {
  name   = "update-site"
  role   = aws_iam_role.deploy.id
  policy = data.aws_iam_policy_document.deploy.json
}

output "deploy_role_arn" {
  description = "Goes in the GitHub secret AWS_ROLE_ARN."
  value       = aws_iam_role.deploy.arn
}
