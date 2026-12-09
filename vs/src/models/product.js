import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

// Model basis
// https://sequelize.org/docs/v6/core-concepts/model-basics/

/*
	Inclusion de foreing keys: https://sequelize.org/docs/v6/core-concepts/model-basics/#column-options
*/

// validations and constrains
// https://sequelize.org/docs/v6/core-concepts/validations-and-constraints/

// Associations
// https://sequelize.org/docs/v6/core-concepts/assocs/

// Getters, Setters & Virtuals
// https://sequelize.org/docs/v6/core-concepts/getters-setters-virtuals/

// Migrations
// https://sequelize.org/docs/v6/other-topics/migrations/


const Product = sequelize.define('Product', {
	id: {
		type: DataTypes.INTEGER,
		primaryKey: true,
		autoIncrement: true
	},

	product_name: {
		type: DataTypes.STRING(100),
		allowNull: false,
		validate: {
			notEmpty: true,
			len: [5, 100]
		}
	},

	price: {
		type: DataTypes.DECIMAL(10, 2),
		allowNull: false,
		validate: {
			min: 0
		}
	},

	size: {
		type: DataTypes.STRING(4),
		allowNull: false
	},

	color: {
		type: DataTypes.STRING(20),
		allowNull: false
	},

	is_in_sale: {
		type: DataTypes.BOOLEAN,
		defaultValue: false,
	},

	sale_percentage: {
		type: DataTypes.DECIMAL(4, 2),
		allowNull: false,
		defaultValue: 0.00,
		validate: {
			min: 0,
			max: 100
		}
	},

	// Calculated attribute: it is not stored in MySQL
	sale_price: {
		type: DataTypes.VIRTUAL,

		get() {
			if (!this.is_in_sale) {
				return null;
			}

			const price = Number(this.getDataValue('price'));
			const percentage = Number(this.getDataValue('sale_percentage'));

			return (price * (1 - percentage / 100)).toFixed(2);
		}
	}

}, {
	tableName: 'product',
	timestamps: true,

	validate: {
		validateSalePrice() {
			if (this.is_in_sale) {
				if (this.is_in_sale && Number(this.sale_percentage) <= 0) {
					throw new Error('Sale percentage must be greater than 0');
				}

				if (!this.is_in_sale && Number(this.sale_percentage) !== 0) {
					throw new Error('Sale percentage must be 0 when product is not on sale');
				}
			}
		}
	}
});

export default Product;