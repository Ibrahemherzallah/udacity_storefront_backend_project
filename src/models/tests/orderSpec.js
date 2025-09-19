"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const orders_model_1 = require("../orders.model");
const store = new orders_model_1.OrderStore();
describe('Order Model', () => {
    const testOrder = {
        user_id: '1',
        status: 'active',
        products: [
            { product_id: '1', quantity: 2 },
            { product_id: '2', quantity: 1 },
        ],
    };
    let createdOrder;
    it('should have index method', () => {
        expect(store.index).toBeDefined();
    });
    it('should have show method', () => {
        expect(store.show).toBeDefined();
    });
    it('should have create method', () => {
        expect(store.create).toBeDefined();
    });
    it('should have delete method', () => {
        expect(store.delete).toBeDefined();
    });
    it('create method should add an order', async () => {
        createdOrder = await store.create(testOrder);
        expect(createdOrder.user_id).toEqual('1');
        expect(createdOrder.status).toEqual('active');
        expect(createdOrder.id).toBeDefined();
    });
    it('index method should return a list of orders', async () => {
        const result = await store.index();
        expect(result.find(o => o.id === createdOrder.id)).toBeDefined();
    });
    it('show method should return the correct order', async () => {
        const order = await store.show(createdOrder.id);
        expect(order.user_id).toEqual('1');
        expect(order.status).toEqual('active');
    });
    it('delete method should remove the order', async () => {
        await store.delete(createdOrder.id);
        const result = await store.index();
        expect(result.find(o => o.id === createdOrder.id)).toBeUndefined();
    });
});
