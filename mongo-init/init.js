db = db.getSiblingDB('charger');

db.createCollection('contributions');
db.contributions.insertOne({
    name: 'gabriel',
    email: 'gabriel@charger.example',    
    info: 'Esto es una info de prueba'
});