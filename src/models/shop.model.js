import { DataTypes, Sequelize } from "sequelize";

export default function shopModel (sequelize) {
    const Shop = sequelize.define(
        'shop', {
            id: {
                type: DataTypes.BIGINT,
                autoIncrement: true,
                primaryKey: true
            },
            name: {
                type: DataTypes.STRING(100),
                allowNull: false
            }, 
        },{
        // timestamps: true, // default: true pour createdAt et modifiedAt
        tableName: 'shop'
    });

    return Shop;
};