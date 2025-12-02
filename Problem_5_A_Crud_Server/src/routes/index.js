const express = require('express')
const v1Route = require('./v1/index')
const router = express.Router()
const docsRoute = require('./docs.route')

const defaultRoutes = [
  {
    path: '/v1',
    route: v1Route
  }
]

const devRoutes = [
  {
    path: '/docs',
    route: docsRoute
  }
]

devRoutes.forEach((route) => {
  router.use(route.path, route.route)
})

defaultRoutes.forEach((route) => {
  router.use(route.path, route.route)
})

module.exports = router
