const { login } = require('./auth/login');
const { listUsers } = require('./api/users');
console.log('demo app loaded', typeof login, typeof listUsers);
