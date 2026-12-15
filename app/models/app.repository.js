const { MongoClient } = require('mongodb');
const denv = require('dotenv');
let collection;

denv.config()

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
    const cli = initConnection()
    const response = await cli.inssertOne(obj)
    
    return response !== null
}


async function listAllContributions() {
    return initConnection()
            .find([])
}


const get_uri = () => {
    const user = process.env.MONGO_USER

    const password = process.env.MONGO_USER_PASSWORD

    return `mongodb://${user}:${password}@localhost:27017/`
}


module.exports = { saveContribution, listAllContributions }