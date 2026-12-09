import { sequelize } from '../config/database.js'

import Purchase from "../models/purchase.js";
import PurchaseDetail from '../models/purchaseDetails.js'

export const createPurchaseService = async (purchaseData) => {

	const { supplier_id, invoice_type, invoice_number, issue_date, tax_amount = 0, details } = purchaseData;

	// Calculate subtotal
	const subtotal = details.reduce((total, detail) => {
		const lineSubtotal = Number((detail.amount * Number(detail.unit_price)).toFixed(2));
		return total + lineSubtotal;
	}, 0);


	const total = Number((subtotal + Number(tax_amount)).toFixed(2));

	// Registers purchase and details
	// (Sequelize will automatically start a transaction and obtain a transaction object t)
	const purchase = await sequelize.transaction(async (t) => {

		// 1. Creates header of the purchase invoice
		const newPurchase = await Purchase.create({
			supplier_id,
			invoice_type,
			invoice_number,
			issue_date,
			subtotal,
			tax_amount,
			total
		}, { t });

		// 2. Creates details associated with the purchase invoice
		const purchaseDetails = details.map(detail => ({
			purchase_id: newPurchase.id,
			product_id: detail.product_id,
			amount: detail.amount,
			unit_price: detail.unit_price,
			subtotal: Number((detail.amount * Number(detail.unit_price)).toFixed(2))
		}));

		await PurchaseDetail.bulkCreate(purchaseDetails, {
			t,
			validate: true
		});

		// 3. Obtain purchase and details
		return await Purchase.findByPk(newPurchase.id, {
			include: [{ model: PurchaseDetail, as: 'details'}],
			t
		});
	});

	return purchase;

}

