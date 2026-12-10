import Tag from '../models/tag.js';
import Product from '../models/product.js';

// Create tag
export const createTagService = async (id_product, tag) => {

	// Find product
	const product = await Product.findByPk(id_product);

	if (!product) return null;

	// Find or create tag
	const [newTag] = await Tag.findOrCreate({ where: { tag } });

	// Associate tag with product
	await product.addTag(newTag);

	return newTag;
};

// Delete a tag
export const deleteTagService = async (id_tag) => {

	const tag = await Tag.findByPk(id_tag);

	if (!tag) return null;

	await tag.destroy;
	return true;
};
