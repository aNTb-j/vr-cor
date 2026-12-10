import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const ProductTag = sequelize.define('ProductTag', {
    id_product: {
        type: DataTypes.INTEGER,
        primaryKey: true
    },
    id_tag: {
        type: DataTypes.INTEGER,
        primaryKey: true
    }
}, {
    tableName: 'product_tags',
    timestamps: false
});

export default ProductTag;