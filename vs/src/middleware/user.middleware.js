import { validateEmailUtil, validatePhoneUtil } from '../utils/validators/functions.utils.js';

const validateUserInfo = (req, res, next) => {
	const { dni, username, constumer_name, surname, mail, phone_number } = req.body;

	// Required fields
	if (!dni || !username || !constumer_name || !surname || !mail || !phone_number) {
		return res.status(400).json({ message: 'Missing required fields' });
	}

	if (!validateEmailUtil(mail)) {
		return res.status(400).json({ message: 'Invalid user mail' });
	}

	if (!validatePhoneUtil(phone_number)) {
		return res.status(400).json({ message: 'Invalid user phone number' });
	}

	next();
}