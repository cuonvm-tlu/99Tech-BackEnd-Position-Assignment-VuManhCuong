const { Strategy: JwtStrategy, ExtractJwt } = require('passport-jwt')
const config = require('./config')
const constant = require('./constant')
const { tokenTypes } = require('./token')
const userService = require('../services/user.service')
const context = require('../helpers/context.helper')

const jwtOptions = {
  secretOrKey: config.jwt.secret,
  jwtFromRequest: ExtractJwt.fromHeader('x-api-key')
}

const jwtVerify = async (payload, done) => {
  try {
    if (payload.type !== tokenTypes.ACCESS) {
      throw new Error('Invalid token type')
    }
    const user = await userService.getUserById(payload.sub)
    if (!user) {
      return done(null, false)
    }
    const store = new Map()
    store.set(constant.THREAD_LOCAL_KEY.EMAIL, payload.email)
    store.set(constant.THREAD_LOCAL_KEY.USER, user)
    context.run(store, done(null, user))
  } catch (error) {
    done(error, false)
  }
}

const jwtStrategy = new JwtStrategy(jwtOptions, jwtVerify)

module.exports = {
  jwtStrategy
}
