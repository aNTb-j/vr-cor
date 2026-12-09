// Usando middleware
// https://expressjs.com/es/guide/using-middleware/

// Escribiendo middleware para uso en aplicaciones Express
// https://expressjs.com/es/guide/writing-middleware/

// Manejo de errores
// https://expressjs.com/es/guide/error-handling/

const validateProduct = (req, res, next) => {
	const { product_name, price, size, color, is_in_sale = false, sale_percentage = 0 } = req.body;

	// Required fields
	if (!product_name || !size || !color || price === undefined) {
		return res.status(400).json({ message: '(M) Missing required fields' });
	}

	// Price validation
	if (!Number.isFinite(Number(price)) || Number(price) < 0) {
		return res.status(400).json({
			message: '(M) Price must be a valid non-negative number'
		});
	}

	// Sale validation
	const percentage = Number(sale_percentage);

	if (!Number.isFinite(percentage) || percentage < 0 || percentage > 100) {
		return res.status(400).json({
			message: '(M) Sale percentage must be between 0 and 100'
		});
	}

	if (is_in_sale && percentage <= 0) {
		return res.status(400).json({
			message: '(M) A product on sale must have a discount greater than 0'
		});
	}

	if (!is_in_sale && percentage !== 0) {
		return res.status(400).json({
			message: '(M) A product without a sale must have a 0 discount'
		});
	}

	next();
};

export default validateProduct;