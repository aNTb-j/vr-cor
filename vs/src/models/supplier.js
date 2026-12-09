import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Supplier = sequelize.define('Supplier', {
	id: {
		type: DataTypes.INTEGER,
		primaryKey: true,
		autoIncrement: true
	},

	supplier_name: {
		type: DataTypes.STRING(40),
		allowNull: false,
		unique: true,
		validate: {
			notEmpty: true,
			len: [4, 40]
		}
	},

	supplier_mail: {
		type: DataTypes.STRING(252),
		allowNull: false,
		unique: true,
		validate: {
			notEmpty: true,
			isEmail: true
		}
	},

	supplier_phone_number: {
		type: DataTypes.STRING(15),
		allowNull: false,
		unique: true,
		validate: {
			notEmpty: true
		}
	},

	supplier_product_list: {
		type: DataTypes.INTEGER,
		allowNull: false,
		unique: true
	}

}, {
	tableName: 'supplier',
	timestamps: true
});

export default Supplier;
