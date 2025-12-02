const express = require('express')
const router = express.Router()
const virtualItemController = require('../../controllers/virtual-item.controller')
const validate = require('../../middlewares/validate.middleware')
const virtualItem = require('../../validate/virtual-item.validate')
const auth = require('../../middlewares/auth.middleware')
const { authorities } = require('../../config/role')

router.delete('/:id', auth(authorities.virtualItem.deleteVirtualItem), validate(virtualItem.softDeleteVirtualItem), virtualItemController.softDeleteVirtualItem)
router.post('/', auth(authorities.virtualItem.createVirtualItem), validate(virtualItem.createVirtualItem), virtualItemController.createVirtualItem)
router.get('/', auth(authorities.virtualItem.getVirtualItem), validate(virtualItem.getAllVirtualItem), virtualItemController.getAllByUserId)
router.put('/', auth(authorities.virtualItem.updateVirtualItem), validate(virtualItem.updateVirtualItem), virtualItemController.updateVirtualItem)

/**
 * @swagger
 * tags:
 *   name: VirtualItem
 *   description: Virtual Item management and retrieval
 */

/**
 * @swagger
 * /api/v1/virtual-item:
 *   post:
 *     summary: create virtual item
 *     tags: [VirtualItem]
 *     security:
 *         - ApiKeyAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - description
 *           properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *           example:
 *             name: john-test-name
 *             description: john-test-description
 *     responses:
 *       "200":
 *         description: OK
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *       "404":
 *         $ref: '#/components/responses/NotFound'
 */

/**
 * @swagger
 * /api/v1/virtual-item:
 *   get:
 *     summary: get all virtual item
 *     tags: [VirtualItem]
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - in: query
 *         name: size
 *         schema:
 *           type: number
 *           default: 50
 *         required: true
 *         description: Page size
 *       - in: query
 *         name: page
 *         schema:
 *           type: number
 *           default: 0
 *         required: true
 *         description: Page number
 *       - in: query
 *         name: isDeleted
 *         schema:
 *           type: boolean
 *           default: false
 *         required: true
 *         description: Include deleted items
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *            schema:
 *               type: object
 *               properties:
 *                 items:
 *                   type: array
 *                 totalPages:
 *                   type: integer
 *                   example: 1
 *                 totalItems:
 *                   type: integer
 *                   example: 1
 *                 currentPage:
 *                   type: integer
 *                   example: 0
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *       "404":
 *         $ref: '#/components/responses/NotFound'
 */

/**
 * @swagger
 * /api/v1/virtual-item:
 *   put:
 *     summary: update virtual item
 *     tags: [VirtualItem]
 *     security:
 *       - ApiKeyAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - id
 *               - name
 *               - description
 *             properties:
 *               id:
 *                 type: string
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *             example:
 *               id: 97b3e863-4c09-4b6a-b457-2b9e2a7a5849
 *               name: name
 *               description: description
 *     responses:
 *       "204":
 *         description: OK
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *       "404":
 *         $ref: '#/components/responses/NotFound'
 */

/**
 * @swagger
 * /api/v1/virtual-item/{id}:
 *   delete:
 *     summary: delete virtual item
 *     tags: [VirtualItem]
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: virtual item id
 *     responses:
 *       "204":
 *         description: OK
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "403":
 *         $ref: '#/components/responses/Forbidden'
 *       "404":
 *         $ref: '#/components/responses/NotFound'
 */

module.exports = router