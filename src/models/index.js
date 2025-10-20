import { Sequelize } from "sequelize";
import productModel from "./product.model.js";

const sequelize = new Sequelize(
    process.env.DB_DATABASE,
    process.env.DB_USERNAME,
    process.env.DB_PASSWORD,
    {
        //host: process.env.DB_SERVER,
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: 'mssql',
        dialectOptions: {
            options: {
                encrypt: true, // ou true si tu es en Azure / HTTPS
                trustServerCertificate: true, // utile en local avec SSL auto-signé
                instanceName: process.env.DB_INSTANCENAME, // si tu utilises une instance nommée
            }
        },
    }
);

// Create object DB
const db = {};

// Add instance of Sequelize
db.sequelize = sequelize;

db.Product = productModel(sequelize);

/*
// Add Association
// - [One to Many] Entity2 - Entity1
db.Entity1.hasMany(db.Entity2, {
    foreignKey: {
        allowNull: false
    },
    onDelete: 'NO ACTION',
    onUpdate: 'CASCADE'
});
db.Entity2.belongsTo(db.Entity1);

// - [Many to Many] Entity1 - Entity2
db.Entity1.belongsToMany(db.Entity2, { through: db.Entity2Entity1 });
db.Entity2.belongsToMany(db.Entity1, { through: db.Entity2Entity1 });
*/

export default db;