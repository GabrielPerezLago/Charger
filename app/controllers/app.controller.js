const { saveContribution, listAllContributions } = require('../models/app.repository')
const log = require('../tools/logger')
const constuibutionTable = ['name', 'email', 'contribution']

async function save(obj) {
    try {
        const _params = _checkArgs(obj)
        
        if (_params !== true) {
            log.info(`No los parametros enviados no son validos`)
            return _params
        }
        
        const _resp = await saveContribution(obj)

        return _resp

    } catch(ex) {
        log.error(`Error app.controller : saveContributions => ${ex} `)
        return false
    }
}


async function listAll() {
    try {
        return _resp = await listAllContributions()
    } catch (error) {
        log.error(`Error app.controller : listAll => ${ex}`)
    }
}




function _checkArgs(object) {
    let error = {}
    if (typeof object !== 'object') return error.obj = `Los datos enviados tienen que ser objetos`

    const keys = Object.keys(object)
    const isObjecValid = constuibutionTable.every(val => keys.includes(val))
    if (!isObjecValid) {
        error.data = `Los datos insertados no son validos `
        return error
    }

    if (!isNonEmptyString(object.name)) 
        error.name = `El nombre estaba vacío`
   

    if (
        !isNonEmptyString(object.email) ||
        !object.email.includes('@') ||
        !object.email.includes('.')
    ) {
        error.email = 'El email no es valido'
    }

    if (!isNonEmptyString(object.contribution))
        error.contribution = 'La contribución no puede estar vacia'

    return Object.keys(error).length === 0 
        ? true 
        : error
}

const isNonEmptyString = (value) => typeof value === 'string' && value.trim() !== ''


module.exports = {save, listAll}