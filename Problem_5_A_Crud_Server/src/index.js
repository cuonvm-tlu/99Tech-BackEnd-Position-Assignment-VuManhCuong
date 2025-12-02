const app = require('./app.js')
const config = require('./config/config')
const logger = require('./config/logger')

const server = app.listen(config.port)

server.on('listening', () => logger.info(`Server running on ${config.port}`))