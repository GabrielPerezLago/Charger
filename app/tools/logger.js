const log4js = require('log4js')

log4js.configure({
    appenders: {
        console: {type: 'stdout',},
        archive: {type: 'file', filename: 'logs/app.log'}
    },
    categories: {
        default: {
            appenders: ['console', 'archive'],
            level: 'info'
        },
        db: {
            appenders: ['archive'],
            level: 'debug'
        }
    }
})


module.exports = log4js.getLogger()
