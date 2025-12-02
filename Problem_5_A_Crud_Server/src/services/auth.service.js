const userService = require('./user.service')
const tokenService = require('./token.service')
const ApiError = require('../utils/api-error')
const bcrypt = require('bcryptjs')
const httpStatus = require('http-status')
const { tokenTypes } = require('../config/token');

const register = async (email, password, name) => {
    await userService.createClientAccount(name, email, password)
    const user = await userService.getUserByEmail(email)   
    return await tokenService.generateAuthTokens(user)  
}

const login = async (email, password) => {
    const user = await userService.getUserByEmail(email)
    if (!user || !(await isPasswordMatch(user, password))) {
      throw new ApiError(httpStatus.UNAUTHORIZED, 'The email or password is incorrect.')
    }
    return await tokenService.generateAuthTokens(user)
  }

const isPasswordMatch = async (user, password) => {
    if (!user.password) {
        throw new ApiError(BAD_REQUEST, 'Something went wrong with your password, please connect to my team to get a new password')
    }
    return bcrypt.compare(password, user.password)
}

const refreshAuth = async (refreshToken) => {
  const refreshTokenDoc = await tokenService.verifyToken(refreshToken, tokenTypes.REFRESH)
  const user = await userService.getUserById(refreshTokenDoc.userId)
  if (!user) {
    logger.info('[AuthService] user not found !!!')
    throw new ApiError(httpStatus.UNAUTHORIZED, 'Please authenticate')
  }
  await refreshTokenDoc.destroy()
  return tokenService.generateAuthTokens(user)
}
  

exports.register = register
exports.login = login
exports.refreshAuth = refreshAuth

