import { Router } from "express";
import { createSupplier } from "../controllers/supplier.controller.js";

const supplierRoutes = Router();

supplierRoutes.post('/create', createSupplier);

export default supplierRoutes;