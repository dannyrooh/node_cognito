# POC Cognito para Autenticação
Poc para fazer a autenticação utilizando Amazon Cognito, permitindo múltiplas formas de login (e-mail, telefone, CPF, CNPJ, ou um “login único” da base de dados SGBD))

___

## Pré requisitos

🛠️ [AWS CLI](https://docs.aws.amazon.com/cli/v1/userguide/cli-chap-configure.html) 
🛠️ [TERRAFORM CLI](https://developer.hashicorp.com/terraform/tutorials/aws-get-started/install-cli)
⚙️ Ter configurado o profile pára AWS com accesskey, secretkey e region
>  edite os arquivos **credentials** e **config** em **\Users\\<SEU_USUARIO>\\.aws\\**

---

## Configurando o Amazon Cognito pelo Terraform

![Terraform](https://img.shields.io/badge/Terraform-623CE4?logo=terraform&logoColor=white&style=for-the-badge)


### 1️⃣ Gerando o deploy da lambda

:point_right: Abra o terminal na pasta do projeto execute

```Shell
deploy.ps1
```


### 2️⃣ Destruir tudo que foi criado na aws

:point_right: Abra o terminal na pasta do projeto execute

```Shell
destroy-all.ps1
```
---

## 💡 Dicas

### Não enviar arquivos zipados ou com senhas para o git

Se quiser garantir que nenhum ZIP antigo vá parar no repositório, rode este comando antes do commit:

```Shell
git rm --cached *.zip
```