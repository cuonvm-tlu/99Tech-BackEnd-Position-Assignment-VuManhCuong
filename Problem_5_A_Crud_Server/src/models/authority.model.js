const { Sequelize } = require('sequelize');
const sequelize  = require('../config/sequelize');

const AuthorityModel = sequelize.define(
  'authorities',
  {
    name: {
      type: Sequelize.STRING,
      primaryKey: true
    }
  },
  {
    timestamps: false
  }
)

module.exports = AuthorityModel
