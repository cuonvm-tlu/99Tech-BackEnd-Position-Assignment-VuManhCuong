const bcrypt = require('bcryptjs')
const UserModel = require('../models/user.model')
const RoleModel = require('../models/role.model')
const AuthorityModel = require('../models/authority.model')
const config = require('../config/config')
const { roles } = require('../config/role')
const { cleanText } = require('../utils/clean-text.util')
const ApiError = require('../utils/api-error')
const httpStatus = require('http-status')

const createUser = async (
    name,
    email,
    password,
    role,
    active = false,
  ) => {
    const cleanEmail = cleanText(email)
    const user = await UserModel.findOne({ where: { email: cleanEmail } })
    if (user) {
      throw new ApiError(httpStatus.BAD_REQUEST, 'user already exists')
    }
    
    // create new user
    const userObj = {
      email: cleanEmail,
      password: await bcrypt.hash(password, config.hashRound),
      name,
      active,
    }
    const newUser = await UserModel.create(userObj)
    await newUser.setRoles([role])
}

const createClientAccount = async (name, email, password) => {
    return await createUser(name, email, password, roles.client, true)
  }

const getUserByEmail = async (email) => {
  return UserModel.findOne({
    where: { email: cleanText(email) },
    include: {
      model: RoleModel,
      as: 'roles',
      include: [
        {
          model: AuthorityModel,
          as: 'authorities'
        }
      ]
    }
  })
}

const getUserById = async (id) => {
  return await UserModel.findOne({
    where: { id },
    include: {
      model: RoleModel,
      as: 'roles',
      include: [
        {
          model: AuthorityModel,
          as: 'authorities'
        }
      ]
    }
  })
}

exports.createClientAccount = createClientAccount
exports.getUserByEmail = getUserByEmail
exports.getUserById = getUserById