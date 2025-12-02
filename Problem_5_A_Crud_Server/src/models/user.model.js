const { Sequelize } = require('sequelize');
const sequelize  = require('../config/sequelize');
const RoleModel = require('./role.model');
const UserRolesModel = require('./user-role.model');
const AuthorityModel = require('./authority.model');
const RoleAuthoritieModel = require('./role-authority.model');
const TokenModel = require('./token.model');

const UserModel = sequelize.define(
  'users',
  {
    id: {
      type: Sequelize.UUID,
      defaultValue: Sequelize.UUIDV4,
      primaryKey: true
    },
    name: {
      type: Sequelize.STRING,
      allowNull: false
    },
    email: {
      type: Sequelize.STRING,
      allowNull: false,
      validate: {
        isEmail: true
      }
    },
    password: {
      type: Sequelize.STRING
    },
    phone: {
      type: Sequelize.STRING
    },
    active: {
      type: Sequelize.BOOLEAN
    }
  },
  {
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  }
)

UserModel.belongsToMany(RoleModel, { as: 'roles', through: UserRolesModel })
RoleModel.belongsToMany(UserModel, { as: 'users', through: UserRolesModel })
RoleModel.belongsToMany(AuthorityModel, { as: 'authorities', through: RoleAuthoritieModel })
AuthorityModel.belongsToMany(RoleModel, { as: 'roles', through: RoleAuthoritieModel })
TokenModel.belongsTo(UserModel)
UserModel.hasMany(TokenModel)

module.exports = UserModel
