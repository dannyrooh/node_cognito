
variable "region" {
  description = "Região da AWS"
  type        = string
}

variable "lambda_pre_auth" {
  description = "ARN da Lambda PreAuth"
  type        = string
}

variable "lambda_pre_sign_up" {
  description = "ARN da função Lambda usada como trigger de pré-cadastro (para impedir duplicidade de e-mail, CPF, CNPJ e telefone)."
  type        = string
}

variable "project_name" {
  description = "Nome do projeto Cognito"
  type        = string
}
