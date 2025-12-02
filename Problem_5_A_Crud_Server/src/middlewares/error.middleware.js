const httpStatus = require('http-status')
const config = require('../config/config')
const logger = require('../config/logger')
const ApiError = require('../utils/api-error')
const _ = require('lodash')

const errorConverter = (err, req, res, next) => {
  let error = err
  // inherit class not working with ES5
  if (!(error && error.name && error.name === 'ApiError')) {
    const statusCode = error.statusCode ? httpStatus.BAD_REQUEST : httpStatus.INTERNAL_SERVER_ERROR
    const message = error.message || httpStatus[statusCode]
    error = new ApiError(statusCode, message, false, err.stack)
  }
  next(error)
}

const errorHandler = (err, req, res, next) => {
  let { statusCode, message, body, stack } = err
  if (config.env === 'production' && !err.isOperational) {
    statusCode = httpStatus.INTERNAL_SERVER_ERROR
    message = httpStatus[httpStatus.INTERNAL_SERVER_ERROR]
  }

  res.locals.errorMessage = err.message

  const response = {
    code: statusCode,
    message,
    ...(!_.isNull(body) && { ...body }),
    ...(config.env === 'development' && { stack })
  }

  if (config.env === 'development') {
    logger.error(err)
  }

  if (statusCode === httpStatus.INTERNAL_SERVER_ERROR) {
    const request = {
      url: req.url
    }
  }

  res.status(statusCode).send(response)
}

module.exports = {
  errorConverter,
  errorHandler
}
