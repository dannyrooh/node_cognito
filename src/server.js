// require('dotenv').config();
require('dotenv').config({ path: require('path').join(__dirname, '.env') });

console.log("COGNITO_CLIENT_ID:", process.env.COGNITO_CLIENT_ID);

const { buildApp } = require('./app');

const PORT = parseInt(process.env.PORT, 10) || 3000;
const HOST = process.env.HOST || '0.0.0.0';

async function start() {
  const app = buildApp();

  try {
    await app.listen({ port: PORT, host: HOST });
    app.log.info(`HTTP server listening on http://${HOST}:${PORT}`);
  } catch (err) {
    app.log.error(err, 'Failed to start Fastify server');
    process.exit(1);
  }
}

if (require.main === module) {
  start();
}

module.exports = { start };
