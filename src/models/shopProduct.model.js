import { DataTypes, Sequelize } from "sequelize";

export default function shopProductModel (sequelize) {
    const ShopProduct = sequelize.define(
        'shopProduct', {}, {
        timestamps: false,
        tableName: 'shopProduct'
    });

    return ShopProduct;
};