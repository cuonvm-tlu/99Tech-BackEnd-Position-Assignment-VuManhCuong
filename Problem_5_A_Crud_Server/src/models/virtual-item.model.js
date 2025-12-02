const { Sequelize } = require('sequelize');
const sequelize  = require('../config/sequelize');
const UserModel = require('./user.model');

const VirtualItemModel = sequelize.define(
    'virtual_items',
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
        description: {
            type: Sequelize.STRING,
            allowNull: true
        },
        userId: {
            field: 'user_id',
            type: Sequelize.UUID,
            allowNull: false
        },
        isDeleted: {
            field: 'is_deleted',
            type: Sequelize.BOOLEAN
        },
        updatedBy: {
            field: 'updated_by',
            type: Sequelize.UUID,
            allowNull: false
        },
        createdBy: {
            field: 'created_by',
            type: Sequelize.UUID,
            allowNull: true
        },
    },
    {
        createdAt: 'created_at',
        updatedAt: 'updated_at'
    }
)
VirtualItemModel.belongsTo(UserModel)
UserModel.hasMany(VirtualItemModel)

module.exports = VirtualItemModel