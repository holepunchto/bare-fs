const fs = require('../..')

fs.watchFile(__filename, { interval: 10 }, () => {})

setTimeout(() => Bare.exit(), 100)
