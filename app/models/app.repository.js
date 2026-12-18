const { MongoClient } = require('mongodb')
const path = require('node:path')
const logger = require('../tools/logger')
require('dotenv')
    .config({
        path: path.resolve(__dirname, '../../.env')
    })


let collection = null

async function initConnection() {

    try {
        logger.info(`Open Repository initConnection`)

        if (collection === null) {
            const mongoClient = new MongoClient(get_uri())
            await mongoClient.connect()
            const db_connection = mongoClient.db('charger')
            collection = db_connection.collection('contributions')
        }

        return collection
    } catch (ex)  {
        logger.error(`Error Repository initConnection => ${ex}`)
    }   

}


async function saveContribution(obj) {
    const cli = await initConnection()

    if (collection === null )  {
        logger.error(`La conexion con la base de datos no ha sido establecida`)
        return false
    }

    logger.info(`Open Repository saveContributions`)

    const response = await cli.insertOne(obj)
    
    return response !== null
}


async function listAllContributions() {
    const cli = await initConnection()
    if (collection === null) {
        logger.error(`La conexion no ha sido establecida , no se pueden listar los objetos`)
        return []
    }
    
    logger.info(`Open Repository listAllContributions`)

    return await cli.find({})
                    .toArray()
}


const get_uri = () => {
    const user = process.env.MONGO_USER

    const password = process.env.MONGO_USER_PASSWORD

    return `mongodb://${user}:${password}@localhost:27017/`
}


module.exports = { saveContribution, listAllContributions }