const UserAttributeEnum = Object.freeze({
  EMAIL: "email",
  CPF: "cpf",
  CNPJ: "cnpj",
  PHONE: "phone_number",
  ID: "sub", // o "id" no Cognito geralmente é o "sub"
  USERNAME: "username",
});

module.exports = { UserAttributeEnum };