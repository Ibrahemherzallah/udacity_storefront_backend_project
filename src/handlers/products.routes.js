"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const product_model_1 = require("../models/product.model");
const verifyAuthToken_1 = __importDefault(require("../middlewares/verifyAuthToken"));
const store = new product_model_1.ProductStore();
const index = async (_req, res) => {
    try {
        const products = await store.index();
        console.log("the products is : ", products);
        res.json(products);
    }
    catch (err) {
        res.status(400);
        res.json(err);
    }
};
const show = async (req, res) => {
    try {
        const product = await store.show(req.params.id);
        res.json(product);
    }
    catch (err) {
        res.status(404).json(err);
    }
};
const create = async (req, res) => {
    try {
        const product = {
            name: req.body.name,
            price: req.body.price,
            category: req.body.category
        };
        const newProduct = await store.create(product);
        res.json(newProduct);
    }
    catch (err) {
        res.status(400).json(err);
    }
};
const destroy = async (req, res) => {
    try {
        const deleted = await store.delete(req.params.id);
        res.json(deleted);
    }
    catch (err) {
        res.status(400).json(err);
    }
};
const products_routes = (app) => {
    app.get('/products', index);
    app.get('/product/:id', show);
    app.post('/products', verifyAuthToken_1.default, create);
    app.delete('/products/:id', destroy);
};
exports.default = products_routes;
