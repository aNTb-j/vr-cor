import { validateEmailUtil, validatePhoneUtil } from '../utils/validators/functions.utils.js';

const validateSupplier = (req, res, next) => {
	const { supplier_name, supplier_mail, supplier_phone_number, supplier_product_list } = req.body;

	// validate required fields
	if (!supplier_name || !supplier_mail || !supplier_phone_number || !supplier_product_list) {
		return res.status(400).josn({ message: '(M) Missing required fields' });
	}

	// validate mail
	if (!validateEmailUtil(supplier_mail)) {
		return res.status(400).josn({ message: '(M) Invalid supplier mail' });
	}

	// validate phone
	if (!validatePhoneUtil(supplier_phone_number)) {
		return res.status(400).josn({ message: '(M) Invalid phone number mail' });
	}

	next();
}