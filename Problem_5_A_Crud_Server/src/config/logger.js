const winston = require('winston');
const constant = require('../config/constant')
const context = require('../helpers/context.helper')

const enumerateErrorFormat = winston.format((info) => {
	if (info instanceof Error) {
		Object.assign(info, { message: info.stack });
	}
	return info;
});

const getPerformBy = () => {
	const store = context.getStore()
	if (store) {
	  const email = store.get(constant.THREAD_LOCAL_KEY.EMAIL)
	  if (email) {
		return `, performed by ${email}`
	  }
	}
	return constant.EMPTY
  }

const logger = winston.createLogger({
	level: 'info',
	format: winston.format.combine(
		enumerateErrorFormat(),
	    winston.format.colorize(),
		winston.format.splat(),
		winston.format.printf(({ level, message }) => `${level}: ${message}${getPerformBy()}`)
	),
	transports: [
		new winston.transports.Console({
			stderrLevels: ['error'],
		}),
	],
});

module.exports = logger;