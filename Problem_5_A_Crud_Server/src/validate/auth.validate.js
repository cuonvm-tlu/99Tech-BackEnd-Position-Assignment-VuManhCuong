const Joi = require('joi')
const { password } = require('./custom.validate')

const register = {
    body: Joi.object().keys({
      email: Joi.string().email().required(),
      password: Joi.string().required().custom(password),
      name: Joi.string().required()
    })
}

const refreshTokens = {
  body: Joi.object().keys({
    refreshToken: Joi.string().required()
  })
}

const login = {
  body: Joi.object().keys({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  })
}

module.exports = {
    register,
    login,
    refreshTokens
}