const Fastify = require('fastify');
const authRoutes = require('./routes/auth');

/**
 * Creates a Fastify instance with the sample routes registered.
 * @param {import('fastify').FastifyServerOptions} [opts]
 */
function buildApp(opts = {}) {
  const fastify = Fastify({
    logger: true,
    ...opts,
  });

  // Simple hello world route for local testing.
  fastify.get('/hello', async () => {
    return { message: 'Hello world!' };
  });


  // Registra as rotas do Cognito
  fastify.register(authRoutes, { prefix: '/auth' });


  return fastify;
}

module.exports = { buildApp };
