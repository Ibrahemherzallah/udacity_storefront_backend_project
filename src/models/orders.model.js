"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderStore = void 0;
const database_1 = __importDefault(require("./database"));
class OrderStore {
    async index() {
        const conn = await database_1.default.connect();
        const sql = 'SELECT * FROM orders';
        const result = await conn.query(sql);
        conn.release();
        return result.rows;
    }
    async show(id) {
        const conn = await database_1.default.connect();
        const sql = 'SELECT * FROM orders WHERE id=$1';
        const result = await conn.query(sql, [id]);
        conn.release();
        return result.rows[0];
    }
    async create(o) {
        const conn = await database_1.default.connect();
        const sql = 'INSERT INTO orders (user_id, status) VALUES ($1, $2) RETURNING *';
        const result = await conn.query(sql, [o.user_id, o.status]);
        const order = result.rows[0];
        if (o.products && o.products.length > 0) {
            for (const p of o.products) {
                await conn.query('INSERT INTO order_products (order_id, product_id, quantity) VALUES ($1, $2, $3)', [order.id, p.product_id, p.quantity]);
            }
        }
        conn.release();
        return order;
    }
    async delete(id) {
        const conn = await database_1.default.connect();
        await conn.query('DELETE FROM order_products WHERE order_id=$1', [id]);
        const sql = 'DELETE FROM orders WHERE id=$1 RETURNING *';
        const result = await conn.query(sql, [id]);
        conn.release();
        return result.rows[0];
    }
}
exports.OrderStore = OrderStore;
