const authService = require('../services/auth.service')
const catchAsync = require('../utils/catch-async.util')

const register = catchAsync(async (req, res) => {
    const { email, password, name } = req.body
    const result = await authService.register(email, password, name )
    res.send(result)
})

const login = catchAsync(async (req, res) => {
    const { email, password, isCorporate } = req.body
    const result = await authService.login(email, password, isCorporate)
    res.send(result)
})

const refreshTokens = catchAsync(async (req, res) => {
    const tokens = await authService.refreshAuth(req.body.refreshToken)
    res.send({ ...tokens })
})
  

module.exports = {
    login,
    register,
    refreshTokens
}