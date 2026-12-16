const { MongoClient } = require('mongodb')
const path = require('node:path')

require('dotenv')
    .config({
        path: path.resolve(__dirname, '../../.env')
    })


let collection = null

async function initConnection() {

    if (collection === null) {
        const mongoClient = new MongoClient(get_uri())
        await mongoClient.connect()
        const db_connection = mongoClient.db('charger')
        collection = db_connection.collection('contributions')
    }

    return collection

}


async function saveContribution(obj) {
    if (Object.entries(obj).length === 0) return
    const cli = await initConnection()
    const response = await cli.insertOne(obj)
    
    return response !== null
}


async function listAllContributions() {
    const cli = await initConnection()
    return await cli.find({})
                    .toArray()
}


const get_uri = () => {
    const user = process.env.MONGO_USER

    const password = process.env.MONGO_USER_PASSWORD

    return `mongodb://${user}:${password}@localhost:27017/`
}


module.exports = { saveContribution, listAllContributions }