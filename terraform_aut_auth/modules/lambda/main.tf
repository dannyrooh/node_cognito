######################################################
# 🧩 Função: Criação de Role compartilhada para Lambdas
######################################################
resource "aws_iam_role" "lambda_exec" {
  name = "${var.project_name}-lambda-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Action = "sts:AssumeRole"
      Effect = "Allow"
      Principal = {
        Service = "lambda.amazonaws.com"
      }
    }]
  })
}

######################################################
# 🔐 Permissões básicas (logs + acesso Cognito)
######################################################
resource "aws_iam_role_policy_attachment" "lambda_logs" {
  role       = aws_iam_role.lambda_exec.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}

resource "aws_iam_role_policy_attachment" "lambda_cognito" {
  role       = aws_iam_role.lambda_exec.name
  policy_arn = "arn:aws:iam::aws:policy/AmazonCognitoReadOnly"
}

resource "aws_iam_role_policy" "lambda_cognito_invoke" {
  name = "${var.project_name}-allow-cognito-invoke"
  role = aws_iam_role.lambda_exec.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Action = [
          "lambda:InvokeFunction"
        ]
        Resource = "*"
      }
    ]
  })
}


######################################################
# ⚙️ Lambda: Pre Authentication
######################################################
resource "aws_lambda_function" "pre_auth" {
  function_name = "${var.project_name}-pre-auth"
  handler       = "index.handler"
  runtime       = "nodejs20.x"
  role          = aws_iam_role.lambda_exec.arn
  timeout       = 5

  filename         = "${path.module}/pre_auth.zip"
  source_code_hash = filebase64sha256("${path.module}/pre_auth.zip")
}

######################################################
# ⚙️ Lambda: Pre Sign-Up (bloqueio de duplicidade)
######################################################
resource "aws_lambda_function" "pre_sign_up" {
  function_name = "${var.project_name}-pre-sign-up"
  handler       = "index.handler" 
  runtime       = "nodejs20.x"
  role          = aws_iam_role.lambda_exec.arn
  timeout       = 5
  
  filename      = "${path.module}/pre_sign_up.zip"
  source_code_hash = filebase64sha256("${path.module}/pre_sign_up.zip")
  
}
