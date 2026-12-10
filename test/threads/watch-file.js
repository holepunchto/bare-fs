const fs = require('../..')

fs.watchFile('test/fixtures/does-not-exist', { persistent: false }, () => {})
