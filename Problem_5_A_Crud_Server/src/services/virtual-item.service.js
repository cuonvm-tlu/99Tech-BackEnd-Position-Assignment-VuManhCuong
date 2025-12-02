const VirtualItemModel = require('../models/virtual-item.model')
const ApiError = require('../utils/api-error')
const httpStatus = require('http-status')
const { getPagination, getPagingData } = require('../utils/pagination.util')

const createVirtualItem = async (
    name,
    description,
    userId
  ) => {
    const virtualItemObj = {
      name,
      description,
      userId,
      createdBy: userId,
      updatedBy: userId
    }
    return await VirtualItemModel.create(virtualItemObj)
}

const getAllByUserId = async (page, size, isDeleted, userId) => {
  const { limit, offset } = getPagination(page, size)
  const virtualItems = await VirtualItemModel.findAndCountAll({
    where: { userId, isDeleted },
    limit,
    offset
  })
  return getPagingData(virtualItems, page, limit)
}

const updateVirtualItem = async (id, name, description, userId) => {
  const virtualItem = await VirtualItemModel.findOne({ where: { id } })
  if (!virtualItem) {
    throw new ApiError(httpStatus.BAD_REQUEST,'Virtual Item not found')
  }
  return await virtualItem.update({
    name,
    description,
    updatedBy: userId
  })
}

const softDeleteVirtualItem = async (id, userId) => {
  const virtualItem = await VirtualItemModel.findOne({ where: { id, isDeleted: false } })
  if (!virtualItem) {
    throw new ApiError(httpStatus.BAD_REQUEST,'Virtual Item not found')
  }
  await virtualItem.update({
    isDeleted: true,
    updatedBy: userId
  })
}


exports.createVirtualItem = createVirtualItem
exports.getAllByUserId = getAllByUserId
exports.updateVirtualItem = updateVirtualItem
exports.softDeleteVirtualItem = softDeleteVirtualItem