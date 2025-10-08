# node_cognito
Poc para fazer a autenticação utilizando Amazon Cognito, permitindo múltiplas formas de login (e-mail, telefone, CPF, CNPJ, ou um “login único” da base de dados SGBD))


## Configurando o Amazon Cognito

1. O cognito será configurado no EUA - Norte da Virgínia (us-east-1)
2. Criar um POOL_ID para o cognito


## Criando a app

```Shell
npm install fastify dotenv @aws-sdk/client-cognito-identity-provider
```


## 1️⃣ Gerando o deploy da lambda

2️⃣ Abra o terminal na pasta do projeto execute

```Shell
cd terraform_aut_auth 
deploy.ps1
```

## Erro ao executar o deploy.ps1

1️⃣ Abra o PowerShell na raiz do projeto (terraform-aut_auth)
2️⃣ Execute:

.\fix-terraform.ps1


3️⃣ Depois, volte a rodar:

.\deploy.ps1

✅ O que o script faz
Etapa	Ação
🧹 Remove duplicatas de outputs.tf e lambda/outputs.tf	
🔧 Corrige blocos Cognito inválidos (string_attribute_constraints)	
🗑️ Apaga plano antigo (tfplan)	
♻️ Reconfigura o Terraform com init -reconfigure	
🚀 Pronto para re-executar deploy.ps1




## 💡 Dicas

### Não enviar arquivos zipados ou com senhas para o git

Se quiser garantir que nenhum ZIP antigo vá parar no repositório, rode este comando antes do commit:

git rm --cached *.zip