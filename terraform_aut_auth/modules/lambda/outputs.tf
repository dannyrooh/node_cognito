##############################################################
# 📤 Saídas das funções Lambda
##############################################################

output "lambda_pre_auth_arn" {
  description = "ARN da função Lambda de pré-autenticação"
  value       = aws_lambda_function.pre_auth.arn
}

output "lambda_pre_sign_up_arn" {
  description = "ARN da função Lambda de pré-cadastro (duplicidade)"
  value       = aws_lambda_function.pre_sign_up.arn
}
