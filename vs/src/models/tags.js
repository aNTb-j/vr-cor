import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Tag = sequelize.define('Tag', {
	id: {
		type: DataTypes.INTEGER,
		primaryKey: true,
		autoIncrement: true
	},

	id_product: {
		type: DataTypes.INTEGER,
		unique: true,
		allowNull: true
	},

	tag: {
		type: DataTypes.STRING,
		unique: true,
		allowNull: true
	}
}, {
	tableName: 'supplier',
	timestamps: true
});

export default Tag;