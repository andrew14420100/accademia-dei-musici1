const createExpoWebpackConfigAsync = require('@expo/webpack-config');

module.exports = async function (env, argv) {
  const config = await createExpoWebpackConfigAsync(env, argv);

  // Rimuovi la sezione "node" che causa errori
  if (config.node) {
    config.node = false;
  }

  // Assicurati che ci sia un entry point app
  if (!config.entry || !config.entry.app) {
    config.entry = { app: ['./App.js'] };
  }

  return config;
};
