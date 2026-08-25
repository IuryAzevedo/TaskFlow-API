/* eslint-disable no-console */

const isTest = process.env.NODE_ENV === 'test';

const logger = {
  info: (...args) => {
    if (!isTest) console.log('[INFO]', ...args);
  },
  warn: (...args) => {
    if (!isTest) console.warn('[WARN]', ...args);
  },
  error: (...args) => {
    if (!isTest) console.error('[ERROR]', ...args);
  },
};

module.exports = { logger };
