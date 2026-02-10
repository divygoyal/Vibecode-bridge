const { checkAuth } = require('./dist/index.js');

module.exports = async function(args) {
  return checkAuth(args);
};
