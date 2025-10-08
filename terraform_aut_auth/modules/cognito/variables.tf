
variable "region" {
  description = "Região da AWS"
  type        = string
}

variable "lambda_pre_auth" {
  description = "ARN da Lambda PreAuth"
  type        = string
}

variable "project_name" {
  description = "Nome do projeto Cognito"
  type        = string
}
