const validatePurchase = (req, res, next) => {
	const { supplier_id, invoice_type, invoice_number, issue_date, tax_amount, details } = req.body;

	// Required fields
	if (!supplier_id || !invoice_type || !invoice_number || !issue_date) {
		return res.status(400).json({ message: '(M) Missing required fields' });
	}

	if (!Array.isArray(details) || details.length === 0) {
		return res.status(400).json({ message: '(M) Purchase must contain at least one product' });
	}

	// Validate details
	for (const detail of details) {
		const { product_id, amount, unit_price } = detail;

		if (
			!product_id || !Number.isInteger(amount) || amount <= 0 ||
			!Number.isFinite(Number(unit_price)) || Number(unit_price) < 0) {
			return res.status(400).json({ message: '(M) One or more details invalid' });
		}
	}

	// validate tax amount
	if (!Number.isFinite(Number(tax_amount)) || Number(tax_amount) < 0) {
		return res.status(400).json({ message: '(M) invalid tax amount' });
	}

	next();
};

export default validatePurchase;