import client from './database';

export type Order = {
  id?: string;
  user_id: string;
  status: 'active' | 'complete';
  products?: { product_id: string; quantity: number }[];
};

export class OrderStore {
  async index(): Promise<Order[]> {
    const conn = await client.connect();
    const sql = 'SELECT * FROM orders';
    const result = await conn.query(sql);
    conn.release();
    return result.rows;
  }

  async show(id: string): Promise<Order> {
    const conn = await client.connect();
    const sql = 'SELECT * FROM orders WHERE id=$1';
    const result = await conn.query(sql, [id]);
    conn.release();
    return result.rows[0];
  }

  async create(o: Order): Promise<Order> {
    const conn = await client.connect();
    const sql = 'INSERT INTO orders (user_id, status) VALUES ($1, $2) RETURNING *';
    const result = await conn.query(sql, [o.user_id, o.status]);
    const order = result.rows[0];

    if (o.products && o.products.length > 0) {
      for (const p of o.products) {
        await conn.query(
          'INSERT INTO order_products (order_id, product_id, quantity) VALUES ($1, $2, $3)',
          [order.id, p.product_id, p.quantity]
        );
      }
    }

    conn.release();
    return order;
  }

  async delete(id: string): Promise<Order> {
    const conn = await client.connect();
    await conn.query('DELETE FROM order_products WHERE order_id=$1', [id]);
    const sql = 'DELETE FROM orders WHERE id=$1 RETURNING *';
    const result = await conn.query(sql, [id]);
    conn.release();
    return result.rows[0];
  }
}
