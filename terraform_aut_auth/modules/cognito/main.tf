resource "random_id" "suffix" {
  byte_length = 4
}

##############################################################
# 🧱 Cognito User Pool
##############################################################
resource "aws_cognito_user_pool" "main" {
  name = "${var.project_name}-user-pool"

  alias_attributes = ["email", "preferred_username"]

  password_policy {
    minimum_length    = 8
    require_lowercase = false
    require_uppercase = false
    require_numbers   = false
    require_symbols   = false
  }

  # 🔹 Atributos customizados
  schema {
    attribute_data_type = "String"
    name                = "cpf"
    mutable             = true
    required            = false
    string_attribute_constraints {
      min_length = 11
      max_length = 11
    }
  }

  schema {
    attribute_data_type = "String"
    name                = "cnpj"
    mutable             = true
    required            = false
    string_attribute_constraints {
      min_length = 14
      max_length = 14
    }
  }

  auto_verified_attributes = ["email"]

  # 🔗 Liga triggers Lambda
  lambda_config {
    pre_authentication = var.lambda_pre_auth
    pre_sign_up         = var.lambda_pre_sign_up
  }
}

##############################################################
# 🧩 App Client
##############################################################
resource "aws_cognito_user_pool_client" "client" {
  name            = "${var.project_name}-client"
  user_pool_id    = aws_cognito_user_pool.main.id
  generate_secret = false

  explicit_auth_flows = [
    "ALLOW_USER_PASSWORD_AUTH",
    "ALLOW_REFRESH_TOKEN_AUTH",
    "ALLOW_USER_SRP_AUTH"
  ]
}

##############################################################
# 🌐 Domínio Cognito
##############################################################
resource "aws_cognito_user_pool_domain" "domain" {
  domain       = "${var.project_name}-${random_id.suffix.hex}"
  user_pool_id = aws_cognito_user_pool.main.id
}

##############################################################
# 🔒 Permissão Lambda → Cognito
##############################################################
resource "aws_lambda_permission" "allow_cognito" {
  statement_id  = "AllowExecutionFromCognito"
  action        = "lambda:InvokeFunction"
  function_name = var.lambda_pre_auth
  principal     = "cognito-idp.amazonaws.com"
  source_arn    = aws_cognito_user_pool.main.arn
}

# Permite que o Cognito invoque a função Lambda de pré-sign-up
resource "aws_lambda_permission" "allow_cognito_pre_sign_up" {
  statement_id  = "AllowCognitoInvokePreSignUp"
  action        = "lambda:InvokeFunction"
  function_name = var.lambda_pre_sign_up
  principal     = "cognito-idp.amazonaws.com"
  source_arn    = aws_cognito_user_pool.main.arn
}
