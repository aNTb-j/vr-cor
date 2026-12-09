import { createSupplierService } from "../service/supplier.service.jss";

export const createSupplier = async (req, res) => {
	try {
		const purchase = await createSupplierService(req.body);
		return res.status(201).json({ message: 'Proveedor registrada correctamente', purchase });

	} catch (error) {
		console.error(error);
		return res.status(500).json({ message: 'Error al crear un proveedor' });
	}
};