import Product from './product.js';
import Stock from './stock.js';


// 1:1

// Un producto tiene un registro de stock
Product.hasOne(Stock, {
	foreignKey: 'product_id',
	as: 'stock'
});

// Un registro de stock pertenece a un producto
Stock.belongsTo(Product, {
	foreignKey: 'product_id',
	as: 'product'
});

// Se utilizan ambos metodos para poder obtener el stock a travez de producto
// o el producto a travez de stock

import Purchase from './purchase.js';
import PurchaseDetail from './purchaseDetails.js';

// https://sequelize.org/docs/v6/core-concepts/assocs/#one-to-many-relationships

// Una compra tiene muchos detalles
Purchase.hasMany(PurchaseDetail, {
	foreignKey: 'purchase_id',
	as: 'details'
});

// Un detalle pertenece a una compra
PurchaseDetail.belongsTo(Purchase, {
	foreignKey: 'purchase_id',
	as: 'purchase'
});

// Un producto puede aparecer en muchos detalles de compra
Product.hasMany(PurchaseDetail, {
	foreignKey: 'product_id',
	as: 'purchaseDetails'
});

// Un detalle corresponde a un producto
PurchaseDetail.belongsTo(Product, {
	foreignKey: 'product_id',
	as: 'product'
});


import Supplier from "./supplier.js";
import SupplierProduct from "./supplierProduct.js";

Supplier.belongsToMany(Product, {
	through: SupplierProduct,
	foreignKey: "supplier_id"
});

Product.belongsToMany(Supplier, {
	through: SupplierProduct,
	foreignKey: "product_id"
});

// Relacion de product con tags
import Tag from './tag.js';

Product.belongsToMany(Tag, {
    through: ProductTag,
    foreignKey: 'id_product'
});

Tag.belongsToMany(Product, {
    through: ProductTag,
    foreignKey: 'id_tag'
});