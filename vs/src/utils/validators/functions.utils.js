function validateEmailUtil(email) {
	// Regular expresion to validate a mail
	const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
	return regex.test(email);
}

function validatePhoneUtil(phone) {
	// Regular expresion to validate a phone
	const regex = /^09[0-9]{7}$/;
	return regex.test(phone);
}