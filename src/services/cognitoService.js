// services/cognitoService.js
const {
  CognitoIdentityProviderClient,
  SignUpCommand,
  InitiateAuthCommand,
  ConfirmSignUpCommand,
} = require('@aws-sdk/client-cognito-identity-provider');

require('dotenv').config();

const client = new CognitoIdentityProviderClient({
  region: process.env.AWS_REGION,
});

const clientId = process.env.COGNITO_CLIENT_ID;

/**
 * Cria um novo usuário no Cognito
 */
async function signUpUser({ username, email, password }) {
  const command = new SignUpCommand({
    ClientId: clientId,
    Username: username,
    Password: password,
    UserAttributes: [
      {
        Name: 'email',  Value: email,
      },
    ],
  });

  try {
    const response = await client.send(command);
    console.log('✅ Usuário criado com sucesso:', response);
    return response;
  } catch (err) {
    console.error('❌ Erro ao criar usuário no Cognito:', err);
    throw err;
  }
}

/**
 * Confirma o cadastro via código enviado por e-mail
 */
async function confirmSignUp({ email, code }) {
  const command = new ConfirmSignUpCommand({
    ClientId: clientId,
    Username: email,
    ConfirmationCode: code,
  });

  const response = await client.send(command);
  return response;
}

/**
 * Faz login e retorna os tokens JWT
 */
async function signInUser({ email, password }) {
  const command = new InitiateAuthCommand({
    AuthFlow: 'USER_PASSWORD_AUTH',
    ClientId: clientId,
    AuthParameters: {
      USERNAME: email,
      PASSWORD: password,
    },
  });

  const response = await client.send(command);
  return response.AuthenticationResult;
}

module.exports = { signUpUser, signInUser, confirmSignUp };
