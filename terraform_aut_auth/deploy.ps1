
# ====================================================================
#  Script de automação Terraform + Lambda + Cognito
#  Projeto: aut_auth
#  Perfil AWS: aut_dev | Região: us-east-1
# ====================================================================

Write-Host "🚀 Iniciando build e deploy Terraform Cognito [aut_auth]..." -ForegroundColor Cyan

$lambdaName = "pre_auth"
$lambdaPath = "modules/lambda/$lambdaName"
$lambdaZip  = "modules/lambda/$lambdaName.zip"
$envFile    = ".env"

# Empacotar Lambda pre_aut
Write-Host "`n📦 Empacotando código da Lambda $lambdaName..." -ForegroundColor Yellow
Push-Location $lambdaPath
if (Test-Path "../$lambdaName.zip") { Remove-Item "../$lambdaName.zip" -Force }
Compress-Archive -Path ./* -DestinationPath ../$lambdaName.zip -Force
Pop-Location

if (!(Test-Path $lambdaZip)) { Write-Host "❌ Erro ao empacotar Lambda! $lambdaName" -ForegroundColor Red; exit 1 }
Write-Host "✅ Lambda $lambdaPath empacotada com sucesso em $lambdaZip" -ForegroundColor Green

# Empacotar Lambda pre_sign_up
$lambdaName = "pre_sign_up"
$lambdaPath = "modules/lambda/$lambdaName"
$lambdaZip  = "modules/lambda/$lambdaName.zip"

Write-Host "`n📦 Empacotando código da Lambda $lambdaName..." -ForegroundColor Yellow
Push-Location $lambdaPath
if (Test-Path "../$lambdaName.zip") { Remove-Item "../$lambdaName.zip" -Force }

# Instala dependências apenas locais (sem dev)
npm install --omit=dev | Out-Null

Compress-Archive -Path ./* -DestinationPath ../$lambdaName.zip -Force
Pop-Location

if (!(Test-Path $lambdaZip)) { Write-Host "❌ Erro ao empacotar Lambda! $lambdaName" -ForegroundColor Red; exit 1 }
Write-Host "✅ Lambda $lambdaPath empacotada com sucesso em $lambdaZip" -ForegroundColor Green

# Terraform
Write-Host "`n🧱 Executando Terraform..." -ForegroundColor Yellow
terraform init | Out-Null
terraform plan -out=tfplan | Out-Null
terraform apply -auto-approve tfplan | Out-Null
if ($LASTEXITCODE -ne 0) { Write-Host "❌ Erro durante execução do Terraform!" -ForegroundColor Red; exit 1 }
Write-Host "✅ Terraform executado com sucesso!" -ForegroundColor Green

# Outputs
Write-Host "`n📤 Coletando outputs do Terraform..." -ForegroundColor Yellow
$outputs = terraform output -json | ConvertFrom-Json
$userPoolId = $outputs.user_pool_id.value
$clientId   = $outputs.client_id.value
$domain     = $outputs.domain.value
$lambdaArn  = $outputs.lambda_arn.value

Write-Host "User Pool ID: $userPoolId"
Write-Host "Client ID: $clientId"
Write-Host "Domain: $domain"
Write-Host "Lambda ARN: $lambdaArn"

# .env
Write-Host "`n📝 Gerando arquivo .env..." -ForegroundColor Yellow
@"
# ====================================================================
# Arquivo gerado automaticamente
# Projeto: aut_auth
# Data: $(Get-Date -Format "yyyy-MM-dd HH:mm:ss")
# ====================================================================
COGNITO_REGION=us-east-1
COGNITO_USER_POOL_ID=$userPoolId
COGNITO_CLIENT_ID=$clientId
COGNITO_DOMAIN=https://$domain.auth.us-east-1.amazoncognito.com
COGNITO_LAMBDA_ARN=$lambdaArn
"@ | Out-File $envFile -Encoding utf8 -Force

Write-Host "✅ Arquivo .env gerado com sucesso!" -ForegroundColor Green
Write-Host "`n🌎 Caminho: $(Resolve-Path $envFile)"
Write-Host "`n🏁 Processo concluído com sucesso!" -ForegroundColor Cyan
