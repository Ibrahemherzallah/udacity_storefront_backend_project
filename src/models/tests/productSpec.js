"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const product_model_1 = require("../product.model");
const store = new product_model_1.ProductStore();
describe("Product Model", () => {
    it('should have an index method', () => {
        expect(store.index).toBeDefined();
    });
    it('should have a show method', () => {
        expect(store.show).toBeDefined();
    });
    it('should have a create method', () => {
        expect(store.create).toBeDefined();
    });
    it('should have a update method', () => {
        expect(store.update).toBeDefined();
    });
    it('should have a delete method', () => {
        expect(store.delete).toBeDefined();
    });
    it('create method should add a prod', async () => {
        const result = await store.create({
            name: 'BMW car',
            price: 40000,
            category: 'Germany',
        });
        expect(result).toEqual({
            id: "1",
            name: 'BMW car',
            price: 40000,
            category: 'Germany',
        });
    });
    it('index method should return a list of products', async () => {
        const result = await store.index();
        expect(result).toEqual([{
                id: "1",
                name: 'BMW car',
                price: 40000,
                category: 'Germany',
            }]);
    });
    it('show method should return the correct product', async () => {
        const result = await store.show("1");
        expect(result).toEqual({
            id: "1",
            name: 'BMW car',
            price: 40000,
            category: 'Germany',
        });
    });
    it('delete method should remove the product', async () => {
        store.delete("1");
        const result = await store.index();
        expect(result).toEqual([]);
    });
});
