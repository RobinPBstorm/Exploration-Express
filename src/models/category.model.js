import DataTypes from "sequelize";

export default function categoryModel (sequelize) {
    const Category = sequelize.define(
        'category', {
            id: {
                type: DataTypes.BIGINT,
                autoIncrement: true,
                primaryKey: true
            },
            name: {
                type: DataTypes.STRING(100),
                allowNull: false
            }
        },{
        // timestamps: true, // default: true pour createdAt et modifiedAt
        tableName: 'category'
    });

    return Category;
};