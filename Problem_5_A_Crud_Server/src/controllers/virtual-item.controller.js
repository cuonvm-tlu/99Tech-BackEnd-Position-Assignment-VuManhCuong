const virtualItemService = require('../services/virtual-item.service')
const catchAsync = require('../utils/catch-async.util')
const httpStatus = require('http-status')

const createVirtualItem = catchAsync(async (req, res) => {
    const { name, description } = req.body
    const userId = req.user.id
    const result = await virtualItemService.createVirtualItem(name, description, userId )
    res.send(result)
})

const getAllByUserId = catchAsync(async (req, res) => {
    const { page, size, isDeleted } = req.query
    const userId = req.user.id
    const result = await virtualItemService.getAllByUserId(page, size, isDeleted, userId)
    res.send(result)
})

const updateVirtualItem = catchAsync(async (req, res) => {
    const { id, name, description } = req.body
    const userId = req.user.id
    const result = await virtualItemService.updateVirtualItem(id, name, description, userId)
    res.send(result)
})

const softDeleteVirtualItem = catchAsync(async (req, res) => {
    const { id } = req.params
    const userId = req.user.id
    await virtualItemService.softDeleteVirtualItem(id, userId)
    res.status(httpStatus.NO_CONTENT).send()
})

module.exports = {
    createVirtualItem,
    getAllByUserId,
    updateVirtualItem,
    softDeleteVirtualItem
}