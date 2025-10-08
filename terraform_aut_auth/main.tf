
terraform {
  required_version = ">= 1.6.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
    random = {
      source  = "hashicorp/random"
      version = "~> 3.5"
    }
  }
}

provider "aws" {
  profile = var.profile
  region  = var.region
}

module "lambda" {
  source        = "./modules/lambda"
  function_name = "cognito-pre-auth-${var.project_name}"
}

module "cognito" {
  source          = "./modules/cognito"
  region          = var.region
  project_name    = var.project_name
  lambda_pre_auth = module.lambda.lambda_arn
}

output "user_pool_id" { value = module.cognito.user_pool_id }
output "client_id"   { value = module.cognito.client_id }
output "domain"      { value = module.cognito.domain }
output "lambda_arn"  { value = module.lambda.lambda_arn }
