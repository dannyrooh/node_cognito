// services/cognitoService.js

const { UserAttributeEnum} = require('../constantes/userAttributeEnum');

const {
  CognitoIdentityProviderClient,
  SignUpCommand,
  InitiateAuthCommand,
  ConfirmSignUpCommand,
  AdminGetUserCommand,
  ListUsersCommand,
} = require('@aws-sdk/client-cognito-identity-provider');

require('dotenv').config();

const client = new CognitoIdentityProviderClient({
  region: process.env.AWS_REGION,
});

const clientId = process.env.COGNITO_CLIENT_ID;
const userPoolId = process.env.COGNITO_USER_POOL_ID;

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
async function confirmSignUpByUsername({ username, code }) {
  const command = new ConfirmSignUpCommand({
    ClientId: clientId,
    Username: username,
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


/**
 * Busca um usuário no Cognito com base em um atributo dinâmico
 */
async function getUserByAttribute(key,value) {
  try {
    if (!key || !value) {
      throw new Error("Chave e valor são obrigatórios.");
    }

    // 🔹 Se for pelo Username → usa AdminGetUserCommand
    if (key === UserAttributeEnum.USERNAME) {
      const command = new AdminGetUserCommand({
        UserPoolId: userPoolId,
        Username: value,
      });

      const response = await client.send(command);

      return {
        username: response.Username,
        createdAt: response.UserCreateDate,
        updatedAt: response.UserLastModifiedDate,
        status: response.UserStatus,
        enabled: response.Enabled,
        attributes: Object.fromEntries(
          response.UserAttributes.map((a) => [a.Name, a.Value])
        ),
      };
    }

    // 🔹 Demais atributos → usa ListUsersCommand com filtro
    const command = new ListUsersCommand({
      UserPoolId: userPoolId,
      Filter: `${key} = "${value}"`,
      Limit: 1,
    });

    const response = await client.send(command);

    if (!response.Users || response.Users.length === 0) {
      return null;
    }

    const user = response.Users[0];

    return {
      username: user.Username,
      createdAt: user.UserCreateDate,
      updatedAt: user.UserLastModifiedDate,
      status: user.UserStatus,
      enabled: user.Enabled,
      attributes: Object.fromEntries(
        user.Attributes.map((a) => [a.Name, a.Value])
      ),
    };
  } catch (error) {
    console.error(`❌ Erro ao buscar usuário por atributo (${key}):`, error);
    throw error;
  }
}




module.exports = { signUpUser, signInUser, confirmSignUpByUsername, getUserByAttribute };
