module.exports = {
    apps: [{
      name: 'bore.rest',
      script: 'npm',
      args: 'start',
      env: {
        NODE_ENV: 'production'
      }
    }]
  }