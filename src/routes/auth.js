// routes/auth.js
const { signUpUser, signInUser, confirmSignUp } = require('../services/cognitoService');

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
      const { email, code } = request.body;
      const result = await confirmSignUp({ email, code });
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
}

module.exports = authRoutes;
