import Stock from "../models/stock";

// Adds stock to a product
export const addStockService = async (product_id, quantity) => {

	// Find product
	const product = await Product.findByPk(product_id);

	if (!product) return null;

	// Create stock
	return await Stock.create({ product_id, quantity });
};