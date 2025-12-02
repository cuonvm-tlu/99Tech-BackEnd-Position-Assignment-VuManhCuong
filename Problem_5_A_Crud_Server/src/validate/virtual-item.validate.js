const Joi = require('joi')

const createVirtualItem = {
    body: Joi.object().keys({
      name: Joi.string().required(),
      description: Joi.string().required()
    })
}

const getAllVirtualItem = {
  query: Joi.object().keys({
    size: Joi.number().integer().required(),
    page: Joi.number().integer().required(),
    isDeleted: Joi.boolean().required()
  })
}

const updateVirtualItem = {
  body: Joi.object().keys({
    id: Joi.string().required(),
    name: Joi.string().required(),
    description: Joi.string().required()
  })
}

const softDeleteVirtualItem = {
  params: Joi.object().keys({
    id: Joi.string().uuid().required()
  })
}

module.exports = {
    createVirtualItem,
    getAllVirtualItem,
    updateVirtualItem,
    softDeleteVirtualItem
}