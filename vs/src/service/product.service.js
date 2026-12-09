import Product from "../models/product.js";

// Obtain all products
export const getAllProductsService = async () => {
	return await Product.findAll();
};

// Create a product
export const createProductService = async (product_data) => {
	const { product_name, price, size, color, is_in_sale, sale_percentage } = product_data;

	return await Product.create({
		product_name,
		price,
		size,
		color,
		is_in_sale,
		sale_percentage
	});
};

// Update a product
export const updateProductService = async (product_id, update_data) => {
	const product = await Product.findByPk(product_id);

	if (!product) return null;

	await product.update(update_data);
	return product;
};

// Eliminate a product
export const deleteProductService = async (product_id) => {
	const product = await Product.findByPk(product_id);

	if (!product) return null;

	await product.destroy;
	return true;
};