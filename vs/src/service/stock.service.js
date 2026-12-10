import Product from "../models/product.js";
import Stock from "../models/stock.js";

// Adds stock to a product
export const addStockService = async (id_product, stock) => {

	// Find product
	const product = await Product.findByPk(id_product);

	if (!product) return null;

	// Create stock
	return Stock.create({ id_product, stock });
};

// Modify stock of a product
export const updateStockService = async (id_product, amount) => {

	const product = await Product.findByPk(id_product);

	if (!product) return null;

	const existingStock = await Stock.findOne({ where: { id_product }});

	if (!existingStock) return null;

	const newStock = existingStock.stock + amount;

	if (newStock < 0) return false;

	return existingStock.update({ stock: newStock });
};