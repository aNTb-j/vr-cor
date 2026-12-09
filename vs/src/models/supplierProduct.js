import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

const SupplierProduct = sequelize.define("SupplierProduct", {
	id_supplier_product: {
		type: DataTypes.INTEGER,
		allowNull: false,
		autoIncrement: true
	}
});

export default SupplierProduct;