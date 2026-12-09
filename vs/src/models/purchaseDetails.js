import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const PurchaseDetail = sequelize.define('PurchaseDetail', {
	id: {
		type: DataTypes.INTEGER,
		primaryKey: true,
		autoIncrement: true
	},
	purchase_id: {
		type: DataTypes.INTEGER,
		allowNull: false
	},
	product_id: {
		type: DataTypes.INTEGER,
		allowNull: false
	},
	amount: {
		type: DataTypes.INTEGER,
		allowNull: false,
		validate: {
			min: 1,
			isInt: true
		}
	},
	unit_price: {
		type: DataTypes.DECIMAL(12, 2),
		allowNull: false
	},
	subtotal: {
		type: DataTypes.DECIMAL(12, 2),
		allowNull: false
	}
}, {
	tableName: 'purchase_details',
	timestamps: true
});

export default PurchaseDetail;