import { Router } from "express";
import { createPurchase } from "../controllers/purchases.controller.js";

const purchasesRoutes = Router();

purchasesRoutes.post('/create', createPurchase);

export default purchasesRoutes;

/*
JSON test

{
    "supplier_id": 2,
    "invoice_type": "A",
    "invoice_number": "0001-00001234",
    "issue_date": "2026-12-02",
    "tax_amount": 45150,
    "details": [
        {
            "product_id": 10,
            "amount": 10,
            "unit_price": 8000
        },
        {
            "product_id": 15,
            "amount": 5,
            "unit_price": 15000
        },
        {
            "product_id": 20,
            "amount": 3,
            "unit_price": 20000
        }
    ]
}
*/