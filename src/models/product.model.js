import { DataTypes, Sequelize } from "sequelize";

export default function productModel (sequelize) {
    const Product = sequelize.define(
        'product', {
            id: {
                type: DataTypes.BIGINT,
                autoIncrement: true,
                primaryKey: true
            },
            name: {
                type: DataTypes.STRING(100),
                allowNull: false
            }, 
            ref: {
                type: DataTypes.STRING(13),
                allowNull: false
            }, 
            price: {
                type: DataTypes.DECIMAL(10,2),
                allowNull: false         
        
            }
        },{
        // timestamps: true, // default: true pour createdAt et modifiedAt
        tableName: 'product'
    });

    return Product;
};