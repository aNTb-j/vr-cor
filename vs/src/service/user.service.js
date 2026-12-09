import User from '../models/user.js';

export const createUserService = async (userData) => {
	const {
		dni,
		username,
		password,
		customer_name,
		surname,
		mail,
		phone_number
	} = userData;

	const normalizedData = {
		dni: String(dni).trim(),
		username,
		password,
		customer_name: customer_name.trim().toLowerCase(),
		surname: surname.trim().toLowerCase(),
		mail: mail.trim().toLowerCase(),
		phone_number: String(phone_number).trim()
	};

	return await User.create(normalizedData);
};


export const updateUserService = async (user_id, updateData) => {
	const user = await User.findByPk(user_id);

	if (!user) {
		return null;
	}

	await user.update(updateData);

	return user;
};