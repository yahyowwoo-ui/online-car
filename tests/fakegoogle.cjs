// Только для теста: библиотека Google проверяет подпись по-настоящему, но ключом из теста вместо ключей из интернета.
const { OAuth2Client } = require('google-auth-library');
OAuth2Client.prototype.getFederatedSignonCertsAsync = async () => ({ certs: { t1: process.env.TEST_PUB }, format: 'PEM' });
