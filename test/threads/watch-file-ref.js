const fs = require('../..')
const Thread = require('bare-thread')

const { file, marker } = Thread.self.data

const watcher = fs.watchFile(file, () => {})

fs.watchFile(file, () => {})

watcher.unref()

setTimeout(() => {
  fs.writeFileSync(marker, '')
  fs.unwatchFile(file)
}, 100).unref()
