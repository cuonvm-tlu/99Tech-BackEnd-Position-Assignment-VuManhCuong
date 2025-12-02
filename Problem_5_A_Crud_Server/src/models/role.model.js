const { Sequelize } = require('sequelize');
const sequelize  = require('../config/sequelize');

const RoleModel = sequelize.define('roles', {
  name: {
    type: Sequelize.STRING,
    primaryKey: true
  }},
  {
    timestamps: false
  }
)

module.exports = RoleModel
