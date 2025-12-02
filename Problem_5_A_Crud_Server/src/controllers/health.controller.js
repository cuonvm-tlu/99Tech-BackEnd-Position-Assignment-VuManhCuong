const catchAsync = require('../utils/catch-async.util')
const httpStatus = require('http-status')

const check = catchAsync(async (req, res) => {
    res.status(httpStatus.OK).send()
})

module.exports = {
    check
}