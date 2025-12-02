const moment = require('moment')
const jwt = require('jsonwebtoken')
const TokenModel = require('../models/token.model');
const config = require('../config/config');
const { tokenTypes } = require('../config/token');
const ApiError = require('../utils/api-error')
const httpStatus = require('http-status')


const generateToken = (userId, expires, type, roles = [], authorities = [], secret = config.jwt.secret, email = null) => {
    const payload = { sub: userId, email, id: userId, iat: moment().unix(), exp: expires.unix(), roles, authorities, type }
    return jwt.sign(payload, secret)
}

const saveToken = async (token, userId, expires, type, blacklisted = false) => {
    return await TokenModel.create({ token, userId, expires: expires.toDate(), type, blacklisted })
}

const generateAuthTokens = async (user) => {
    const roles = user.roles.map((r) => r.name)
    const authorities = user.roles.reduce((arr, r) => [...arr, ...r.authorities.map((a) => a.name)], [])
    const accessTokenExpires = moment().add(config.jwt.accessExpirationMinutes, 'minutes')
    const accessToken = generateToken(user.id, accessTokenExpires, tokenTypes.ACCESS, roles, authorities, config.jwt.secret, user.email)
  
    const refreshTokenExpires = moment().add(config.jwt.refreshExpirationDays, 'days')
    const refreshToken = generateToken(user.id, refreshTokenExpires, tokenTypes.REFRESH, roles)
    await saveToken(refreshToken, user.id, refreshTokenExpires, tokenTypes.REFRESH)
  
    return {
      access: {
        token: accessToken
      },
      refresh: {
        token: refreshToken
      }
    }
}

const verifyToken = async (token, type) => {
  let payload
  try {
    payload = jwt.verify(token, config.jwt.secret)
  } catch (e) {
    throw new ApiError(httpStatus.UNAUTHORIZED, 'Token invalid')
  }

  const tokenDoc = await getToken(token, type, payload.sub, false)
  if (!tokenDoc) {
    throw new ApiError(httpStatus.UNAUTHORIZED, 'Token not found')
  }
  return tokenDoc
}

const getToken = async (token, type, userId, blacklisted = false) => {
  return await TokenModel.findOne({ where: { token, type, userId, blacklisted } })
}

exports.generateAuthTokens = generateAuthTokens
exports.verifyToken = verifyToken
