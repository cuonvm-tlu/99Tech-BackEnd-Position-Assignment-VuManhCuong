const morgan = require('morgan')
const logger = require('./logger')
const { hideSensitive } = require('../utils/hide-sensitive-info.util')

morgan.token('message', (req, res) => res.locals.errorMessage || '')
morgan.token('body', (req) => {
  const payload = hideSensitive(req.body)
  return JSON.stringify(payload)
})

const successResponseFormat = ':method :url :status :user-agent - :response-time ms - :body'
const errorResponseFormat = ':method :url :status :user-agent - message: :message - :body '

const successHandler = morgan(successResponseFormat, {
  skip: (req, res) => res.statusCode >= 400,
  stream: { write: (message) => logger.info(message.trim()) }
})

const errorHandler = morgan(errorResponseFormat, {
  skip: (req, res) => res.statusCode < 400,
  stream: { write: (message) => logger.error(message.trim()) }
})

module.exports = {
  successHandler,
  errorHandler
}
