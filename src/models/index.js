const { sequelize } = require('../config/database');
const Gestion = require('./gestion.model');

const models = {
  Gestion,
};

Object.values(models).forEach((model) => {
  if (model.associate) model.associate(models);
});

module.exports = {
  sequelize,
  ...models,
};
