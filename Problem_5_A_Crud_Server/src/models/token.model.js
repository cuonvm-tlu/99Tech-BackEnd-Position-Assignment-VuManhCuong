const { Sequelize } = require('sequelize');
const sequelize  = require('../config/sequelize');
const {tokenTypes} = require('../config/token');

const TokenModel = sequelize.define(
  'tokens',
  {
    id: {
      type: Sequelize.UUID,
      defaultValue: Sequelize.UUIDV4,
      primaryKey: true
    },
    token: {
      type: Sequelize.STRING
    },
    userId: {
        field: 'user_id',
        type: Sequelize.UUID,
        allowNull: false
    },
    type: {
      type: String,
      enum: [tokenTypes.REFRESH],
      required: true
    },
    expires: {
      type: Date,
      required: true
    },
    blacklisted: {
      type: Boolean,
      default: false
    }
  },
  {
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  }
)

module.exports = TokenModel
