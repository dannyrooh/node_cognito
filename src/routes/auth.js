// routes/auth.js
const { signUpUser, signInUser, confirmSignUpByUsername, getUserByAttribute} = require('../services/cognitoService');
const { UserAttributeEnum} = require('../constantes/userAttributeEnum');

async function authRoutes(fastify) {
  // Registro de usuário
  fastify.post('/signup', async (request, reply) => {
    try {
      const { username, email, password } = request.body;

      if (!username) {
        return reply.code(400).send({ error: 'O campo username é obrigatório.' });
      }

      const result = await signUpUser({ username, email, password });
      return reply.code(201).send({ message: 'Usuário criado', result });
    } catch (error) {
      fastify.log.error(error);
      return reply.code(400).send({ error: error.message });
    }
  });

  // Confirmação de cadastro
  fastify.post('/confirm', async (request, reply) => {
    try {
      const { username, code } = request.body;
      const result = await confirmSignUpByUsername({ username, code });
      return reply.code(200).send({ message: 'Conta confirmada', result });
    } catch (error) {
      fastify.log.error(error);
      return reply.code(400).send({ error: error.message });
    }
  });

  // Login
  fastify.post('/signin', async (request, reply) => {
    try {
      const { email, password } = request.body;
      const tokens = await signInUser({ email, password });
      return reply.code(200).send({
        message: 'Autenticação bem-sucedida',
        tokens,
      });
    } catch (error) {
      fastify.log.error(error);
      return reply.code(401).send({ error: error.message });
    }
  });

  
  /**
   * GET /username/:value
   * Retorna informações do usuário do Cognito pelo username
   */
  fastify.get("/username/:value", async (request, reply) => {
    try {
      const { value } = request.params;

      const user = await getUserByAttribute(UserAttributeEnum.USERNAME,value);

      console.log("Usuário retornado:", user);

      if (!user) {
        return reply.code(404).send({ message: "Usuário não encontrado" });
      }

      return reply.code(200).send(user);

    } catch (error) {
      console.error("❌ Erro ao buscar usuário:", error);
      return reply.code(500).send({ message: "Erro interno ao consultar Cognito" });
    }
  });

  /**
   * GET /cpf/:value
   * Retorna informações do usuário do Cognito pelo username
   */
  fastify.get("/cpf/:value", async (request, reply) => {
    try {
      const { value } = request.params;

      const user = await getUserByAttribute(UserAttributeEnum.CPF,value);

      console.log("Usuário retornado:", user);

      if (!user) {
        return reply.code(404).send({ message: "Usuário não encontrado" });
      }

      return reply.code(200).send(user);

    } catch (error) {
      console.error("❌ Erro ao buscar usuário:", error);
      return reply.code(500).send({ message: "Erro interno ao consultar Cognito" });
    }
  });

  /**
   * GET /cnpj/:value
   * Retorna informações do usuário do Cognito pelo username
   */
  fastify.get("/cnpj/:value", async (request, reply) => {
    try {
      const { value } = request.params;

      const user = await getUserByAttribute(UserAttributeEnum.CNPJ,value);

      console.log("Usuário retornado:", user);

      if (!user) {
        return reply.code(404).send({ message: "Usuário não encontrado" });
      }

      return reply.code(200).send(user);

    } catch (error) {
      console.error("❌ Erro ao buscar usuário:", error);
      return reply.code(500).send({ message: "Erro interno ao consultar Cognito" });
    }
  });

   /**
   * GET /email/:value
   * Retorna informações do usuário do Cognito pelo email
   */
  fastify.get("/email/:value", async (request, reply) => {
    try {
      const { value } = request.params;

      const user = await getUserByAttribute(UserAttributeEnum.EMAIL,value);

      console.log("Usuário retornado:", user);

      if (!user) {
        return reply.code(404).send({ message: "Usuário não encontrado" });
      }

      return reply.code(200).send(user);

    } catch (error) {
      console.error("❌ Erro ao buscar usuário:", error);
      return reply.code(500).send({ message: "Erro interno ao consultar Cognito" });
    }
  });

   /**
   * GET /id/:value
   * Retorna informações do usuário do Cognito pelo email
   */
  fastify.get("/id/:value", async (request, reply) => {
    try {
      const { value } = request.params;

      const user = await getUserByAttribute(UserAttributeEnum.ID,value);

      console.log("Usuário retornado:", user);

      if (!user) {
        return reply.code(404).send({ message: "Usuário não encontrado" });
      }

      return reply.code(200).send(user);

    } catch (error) {
      console.error("❌ Erro ao buscar usuário:", error);
      return reply.code(500).send({ message: "Erro interno ao consultar Cognito" });
    }
  });  



}

module.exports = authRoutes;
