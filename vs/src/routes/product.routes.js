import { Router } from "express";
import validateProduct from "../middleware/product.middleware.js";
import { getAllProducts, createProduct, updateProduct } from "../controllers/product.controller.js";

const productRoutes = Router();

productRoutes.get('/all', getAllProducts);
productRoutes.post('/create', validateProduct, createProduct);
productRoutes.put('/edit/:id', validateProduct, updateProduct);

export default productRoutes;