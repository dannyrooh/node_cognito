
variable "region" {
  description = "Região AWS"
  type        = string
  default     = "us-east-1"
}

variable "profile" {
  description = "Perfil configurado na AWS CLI"
  type        = string
  default     = "aut_dev"
}

variable "project_name" {
  description = "Prefixo base para recursos"
  type        = string
  default     = "aut-auth"
}
