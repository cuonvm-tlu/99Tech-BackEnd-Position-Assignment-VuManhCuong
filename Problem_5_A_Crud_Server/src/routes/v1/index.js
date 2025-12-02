const express = require('express')
const router = express.Router()
const authRoute = require('./auth.route')
const healthRoute = require('./health.route')
const virtualItemRoute = require('./virtual-item.route')

const defaultRoutes = [
  {
    path: '/auth',
    route: authRoute
  },
  {
    path: '/health',
    route: healthRoute
  },
  {
    path: '/virtual-item',
    route: virtualItemRoute
  }
]

defaultRoutes.forEach((route) => {
  router.use(route.path, route.route)
})

module.exports = router
