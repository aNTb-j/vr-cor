import { sequelize } from '../config/database.js';

import Supplier from '../models/supplier.js';
import SupplierProduct from '../models/supplierProduct.js';


// Crear un proveedor
export const createSupplierService = async (suplier_data) => {
	const { supplier_name, supplier_mail, supplier_phone_number, supplier_product_list } = suplier_data;

	return await sequelize.transaction(async (t) => {

		// Create supplier
		const supplier = await Supplier.create({
			supplier_name,
			supplier_mail,
			supplier_phone_number
		}, { transaction: t });

		// Create supplier-product relationships
		if (supplier_product_list?.length > 0) {

			const supplierProducts = supplier_product_list.map((product) => ({
				supplier_id: supplier.id,
				product_id: product.product_id
			}));

			await SupplierProduct.bulkCreate(supplierProducts, { transaction: t });
		}

		return supplier;
	});
};

// Modificar proveedor
export const updateSupplierService = async (supplier_id, updatedData) => {
	const { supplier_name, supplier_mail, supplier_phone_number, supplier_product_list } = updatedData;

	return await sequelize.transaction(async (t) => {

		// Find supplier
		const supplier = await Supplier.findByPk(supplier_id, {
			transaction: t
		});

		if (!supplier) return null;

		// Update supplier information
		await supplier.update({
			supplier_name,
			supplier_mail,
			supplier_phone_number
		}, { transaction: t });

		// Update supplier-product relationships
		if (supplier_product_list !== undefined) {

			// Delete previous relationships
			await SupplierProduct.destroy({
				where: { supplier_id },
				transaction: t
			});

			// Create new relationships
			if (supplier_product_list.length > 0) {

				const supplierProducts = supplier_product_list.map((product) => ({
					supplier_id,
					product_id: product.product_id
				}));

				await SupplierProduct.bulkCreate(supplierProducts, { transaction: t });
			}
		}

		return supplier;
	});
};

