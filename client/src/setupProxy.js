const { createProxyMiddleware } = require('http-proxy-middleware')

// Development only: forwards API and image requests to the Express server.
module.exports = function (app) {
  app.use(
    ['/api', '/media'],
    createProxyMiddleware({ target: process.env.API_PROXY_TARGET || 'http://localhost:5080' })
  )
}
