const { Sequelize } = require('sequelize');
const sequelize  = require('../config/sequelize');

const UserRolesModel = sequelize.define(
  'user_roles',
  {
    userId: {
      field: 'user_id',
      type: Sequelize.UUID
    },
    roleName: {
      field: 'role_name',
      type: Sequelize.TEXT
    }
  },
  {
    timestamps: false
  }
)

module.exports = UserRolesModel
