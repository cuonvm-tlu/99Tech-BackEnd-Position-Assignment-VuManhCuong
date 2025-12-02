const Joi = require('joi')
require('dotenv').config()

const envVarsSchema = Joi.object()
  .keys({
    NODE_ENV: Joi.string().valid('production', 'staging', 'test', 'development').required(),
    PORT: Joi.number().default(3000),
    POSTGRES_HOST: Joi.string().required(),
    POSTGRES_DB: Joi.string().required(),
    POSTGRES_USER: Joi.string().required(),
    POSTGRES_PASSWORD: Joi.string().required(),
    ENABLE_SQL_LOGGING: Joi.string().required(),
    MIN_CONNECTION: Joi.number().required(),
    MAX_CONNECTION: Joi.number().required(),
    JWT_SECRET: Joi.string().required(),
    JWT_ACCESS_EXPIRATION_MINUTES: Joi.string().required(),
    JWT_REFRESH_EXPIRATION_DAYS: Joi.string().required(),
  })
  .unknown()

  const { value: envVars, error } = envVarsSchema.prefs({ errors: { label: 'key' } }).validate(process.env)

  if (error) {
    throw new Error(`Missing environment variable: ${error.message}`)
  }
module.exports = {
    env: envVars.NODE_ENV,
    port: envVars.PORT,
    database: {
      host: envVars.POSTGRES_HOST,
      databaseName: envVars.POSTGRES_DB,
      username: envVars.POSTGRES_USER,
      password: envVars.POSTGRES_PASSWORD,
      minConnection: envVars.MIN_CONNECTION,
      maxConnection: envVars.MAX_CONNECTION,
      enableSqlLogging: envVars.ENABLE_SQL_LOGGING,
    },
    jwt: {
      secret: envVars.JWT_SECRET,
      accessExpirationMinutes: envVars.JWT_ACCESS_EXPIRATION_MINUTES,
      refreshExpirationDays: envVars.JWT_REFRESH_EXPIRATION_DAYS
    },
    hashRound: 10
}