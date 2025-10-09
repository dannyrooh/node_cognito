// ✅ Compatível com AWS Lambda Node.js 20.x
const {
  CognitoIdentityProviderClient,
  ListUsersCommand,
} = require("@aws-sdk/client-cognito-identity-provider");

// 🔧 Cria cliente global (fora do handler para reuso)
const cognitoClient = new CognitoIdentityProviderClient({});

exports.handler = async (event) => {
  try {
    const { userPoolId, request } = event;
    const attrs = request.userAttributes || {};

    const email = attrs.email;
    const cpf = attrs["custom:cpf"];
    const cnpj = attrs["custom:cnpj"];
    const phone = attrs.phone_number;

    const filters = [
      email ? `email = "${email}"` : null,
      cpf ? `custom:cpf = "${cpf}"` : null,
      cnpj ? `custom:cnpj = "${cnpj}"` : null,
      phone ? `phone_number = "${phone}"` : null,
    ].filter(Boolean);

    for (const filter of filters) {
      const cmd = new ListUsersCommand({
        UserPoolId: userPoolId,
        Filter: filter,
        Limit: 1,
      });

      const result = await cognitoClient.send(cmd);

      if (result.Users && result.Users.length > 0) {
        console.log("❌ Cadastro duplicado detectado:", filter);
        throw new Error(
          `Usuário com ${filter.split("=")[0].trim()} já cadastrado.`
        );
      }
    }

    console.log("✅ Nenhum conflito encontrado, prosseguindo com cadastro...");
    return event;
  } catch (error) {
    console.error("🔥 Erro no PreSignUp:", error);
    throw error;
  }
};
