const { Sequelize } = require('sequelize');
const sequelize  = require('../config/sequelize');

const RoleAuthoritieModel = sequelize.define(
  'role_authorities',
  {
    authorityName: {
      field: 'authority_name',
      type: Sequelize.TEXT,
      allowNull: false
    },
    roleName: {
      field: 'role_name',
      type: Sequelize.TEXT,
      allowNull: false
    }
  },
  {
    timestamps: false
  }
)

module.exports = RoleAuthoritieModel
