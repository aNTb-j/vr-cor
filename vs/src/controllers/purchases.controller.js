import { createPurchaseService } from "../service/purchase.service.js";

export const createPurchase = async (req, res) => {
	try {
		const purchase = await createPurchaseService(req.body);
		return res.status(201).json({ message: 'Compra registrada correctamente', purchase });

	} catch (error) {
		console.error(error);
		return res.status(500).json({ message: 'Error al crear una compra' });
	}
};