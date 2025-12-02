const { Sequelize } = require('sequelize');

const config = require('./config')

const init = () => {
  return new Sequelize(config.database.databaseName, config.database.username, config.database.password, {
    host: config.database.host,
    dialect: 'postgres',
    logging: config.database.enableSqlLogging === 'Enable' ? console.log : false,
    pool: {
      max: 20,
      min: 10,
      acquire: 120000,
      idle: 60000
    }
  })
}

const sequelize = init()

module.exports = sequelize
