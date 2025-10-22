import { Sequelize } from "sequelize";
import productModel from "./product.model.js";
import shopModel from "./shop.model.js";
import shopProductModel from "./shopProduct.model.js";
import categoryModel from "./category.model.js";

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

// CreateModel
db.Product = productModel(sequelize);
db.Category = categoryModel(sequelize);
db.Shop = shopModel(sequelize);
db.ShopProduct = shopProductModel(sequelize);

// Add Association
// - [One to Many] Entity2 - Entity1
// db.Entity1.hasMany(db.Entity2, {
//     foreignKey: {
//         allowNull: false
//     },
//     onDelete: 'NO ACTION',
//     onUpdate: 'CASCADE'
// });
// db.Entity2.belongsTo(db.Entity1);
db.Category.hasMany(
    db.Product, {
        foreignKey: {
            name: "categoryId",
            allowNull: true
        },
        onDelete: 'NO ACTION',
        onUpdate: 'CASCADE'
});
db.Product.belongsTo(
    db.Category, {
      foreignKey: "categoryId",
      as: "category",
});

// - [Many to Many] Entity1 - Entity2
db.Shop.belongsToMany(
    db.Product, { 
        through: db.ShopProduct, 
        foreignKey: 'productId',     // nom de la clé côté User
});
db.Product.belongsToMany(
    db.Shop, { 
        through: db.ShopProduct, 
        foreignKey: 'shop1Id',     // nom de la clé côté User
});
//db.Entity1.belongsToMany(db.Entity2, { through: db.Entity2Entity1 });
//db.Entity2.belongsToMany(db.Entity1, { through: db.Entity2Entity1 });


export default db;