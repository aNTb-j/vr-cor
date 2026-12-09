import express from 'express';
import cors from 'cors';

import { sequelize } from './config/database.js';

import productRoutes from './routes/product.routes.js';
import userRoutes from './routes/user.routes.js';
import purchasesRoutes from './routes/purchase.routes.js';
import supplierRoutes from './routes/supplier.routes.js';

// asociaciones
import './models/associations.js';

// https://expressjs.com/es/resources/middleware/cors/

const app = express();

const port = process.env.PORT ?? 3000;

app.disable("x-powered-by")

app.use(express.json());

app.use(cors({
	origin: 'http://localhost:5173',
	methods: ['GET', 'POST', 'PUT', 'DELETE'],
	allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use('/product', productRoutes);
app.use('/user', userRoutes);
app.use('/purchase', purchasesRoutes);
app.use('/supplier', supplierRoutes);

const startServer = async () => {
	try {
		await sequelize.authenticate();

		await sequelize.sync();

		console.log('Database connected and synchronized.');

		app.listen(port, () => {
			console.log(`Server running on port ${port}`);
		});

	} catch (error) {
		console.error('Application startup failed:', error);
		process.exit(1);
	}
};

startServer();