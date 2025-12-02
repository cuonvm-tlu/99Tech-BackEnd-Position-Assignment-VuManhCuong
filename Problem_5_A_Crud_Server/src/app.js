const express = require('express')
const routes = require('./routes')
const passport = require('passport')
const helmet = require('helmet')
const { jwtStrategy } = require('./config/passport')
const { errorConverter, errorHandler } = require('./middlewares/error.middleware')
const ApiError = require('./utils/api-error')
const httpStatus = require('http-status')
const morgan = require('./config/morgan')

const app = express()

app.use(morgan.successHandler)
app.use(morgan.errorHandler)

app.use(helmet())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))


app.use(passport.initialize())
passport.use('jwt', jwtStrategy)

app.use('/api', routes)

app.use((req, res, next) => {
    next(new ApiError(httpStatus.NOT_FOUND, 'Not found'))
  })

// convert error to ApiError, if needed
app.use(errorConverter)

// handle error
app.use(errorHandler)

module.exports = app