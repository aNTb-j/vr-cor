import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const User = sequelize.define('User', {
	id: {
		type: DataTypes.INTEGER,
		primaryKey: true,
		autoIncrement: true
	},

	dni: {
		type: DataTypes.STRING(20),
		allowNull: false,
		unique: true,
		validate: {
			notEmpty: true,
			len: [7, 20]
		}
	},

	username: {
		type: DataTypes.STRING(30),
		allowNull: false,
		unique: true,
		validate: {
			notEmpty: true,
			len: [3, 30]
		}
	},

	password: {
		type: DataTypes.STRING(30),
		allowNull: false,
		validate: {
			notEmpty: true,
			len: [8, 30]
		}
	},

	customer_name: {
		type: DataTypes.STRING(60),
		allowNull: false,
		validate: {
			notEmpty: true,
			len: [2, 60]
		}
	},

	surname: {
		type: DataTypes.STRING(60),
		allowNull: false,
		validate: {
			notEmpty: true,
			len: [2, 60]
		}
	},

	mail: {
		type: DataTypes.STRING(254),
		allowNull: false,
		unique: true,
		validate: {
			notEmpty: true,
			isEmail: true
		}
	},

	phone_number: {
		type: DataTypes.STRING(25),
		allowNull: false,
		unique: true,
		validate: {
			notEmpty: true
		}
	}

}, {
	tableName: 'user',
	timestamps: true
});

export default User;
