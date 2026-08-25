const { createApp } = require('./src/app');
const { env } = require('./src/config/env');
const { logger } = require('./src/utils/logger');

const app = createApp();

app.listen(env.port, () => {
  logger.info(`Servidor rodando em http://localhost:${env.port} [${env.nodeEnv}]`);
});
