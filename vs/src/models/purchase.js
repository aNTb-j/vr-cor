import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Purchase = sequelize.define('Purchase', {
	id: {
		type: DataTypes.INTEGER,
		primaryKey: true,
		autoIncrement: true
	},
	supplier_id: {
		type: DataTypes.INTEGER,
		allowNull: false
	},
	invoice_type: { // tipo de factura (A, B, ...)
		type: DataTypes.STRING(5),
		allowNull: false
	},
	invoice_number: { // numero de factura
		type: DataTypes.STRING(20),
		allowNull: false
	},
	issue_date: { // feche de emision
		type: DataTypes.DATEONLY,
		allowNull: false
	},
	subtotal: {
		type: DataTypes.DECIMAL(12, 2),
		allowNull: false
	},
	tax_amount: {
		type: DataTypes.DECIMAL(12, 2),
		allowNull: false,
		defaultValue: 0
	},
	total: {
		type: DataTypes.DECIMAL(12, 2),
		allowNull: false
	}
}, {
	tableName: 'purchases',
	timestamps: true
});

export default Purchase;