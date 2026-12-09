import { getAllProductsService, createProductService, updateProductService, deleteProductService } from "../service/product.service.js";

export const getAllProducts = async (req, res) => {
	try {
		const products = await getAllProductsService();
		return res.status(200).json(products);

	} catch (error) {
		console.error(error);
		return res.status(500).json({ message: '(C) Error al obtener los productos' });
	}
};


export const createProduct = async (req, res) => {
	try {
		const product = await createProductService(req.body);
		return res.status(201).json({ message: '(C) Producto creado con éxito', data: product });

	} catch (error) {
		console.error(error);
		return res.status(500).json({ message: '(C) Error al crear el producto' });
	}
};


export const updateProduct = async (req, res) => {
	try {
		const product_id = req.params.id;
		const product = await updateProductService(product_id, req.body);

		if (!product) {
			return res.status(404).json({ message: '(C) Producto no encontrado' });
		}

		return res.status(200).json({ message: '(C) Producto actualizado con éxito', data: product });

	} catch (error) {
		console.error(error);
		return res.status(500).json({ message: '(C) Error en al actualizar el producto' });
	}
};

export const deleteProduct = async (req, res) => {
	try {
		const product_id = req.params.id;
		const product = await deleteProductService(product_id);

		if (!product) {
			return res.status(404).json({ message: '(C) Producto no encontrado' });
		}

		return res.status(200).json({ message: '(C) Producto actualizado con éxito', data: product });
	} catch (error) {
		console.error(error);
		return res.status(500).json({ message: '(C) Error al eliminar el producto' });
	}
}