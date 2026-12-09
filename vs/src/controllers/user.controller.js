import { createUserService, updateUserService } from "../service/user.service.js";


export const createUser = async (req, res) => {
	try {
		const user = await createUserService(req.body);
		return res.status(201).json({ message: '(C) Usuario creado con éxito', data: user });

	} catch (error) {
		console.error(error);
		return res.status(500).json({ message: '(C) Error al crear el usuario' });
	}
};


export const updateUser = async (req, res) => {
	try {
		const user = await updateUserService(req.params.id, req.body);

		if (!user) {
			return res.status(404).json({ message: '(C) Usuario no encontrado' });
		}

		return res.status(200).json({ message: '(C) Usuario actualizado con éxito', data: user });

	} catch (error) {
		console.error(error);
		return res.status(500).json({ message: '(C) Error al actualizar el usuario' });
	}
};