import client from './database'; 

export type Product = {
  id?: string;
  name: string;
  price: number;
  category?: string;
};

export class ProductStore {
  async index(): Promise<Product[]> {
    const conn = await client.connect();
    const sql = 'SELECT * FROM products';
    const result = await conn.query(sql);
    conn.release();
    return result.rows;
  }

  async show(id: string): Promise<Product> {
    const conn = await client.connect();
    const sql = 'SELECT * FROM products WHERE id=$1';
    const result = await conn.query(sql, [id]);
    conn.release();
    return result.rows[0];
  }

  async create(p: Product): Promise<Product> {
    const conn = await client.connect();
    const sql = 'INSERT INTO products (name, price, category) VALUES ($1, $2, $3) RETURNING *';
    const result = await conn.query(sql, [p.name, p.price, p.category]);
    conn.release();
    return result.rows[0];
  }

  async update(p: Product): Promise<Product> {
    const conn = await client.connect();
    const sql = 'UPDATE products SET name=$1, price=$2, category=$3 WHERE id=$4 RETURNING *';
    const result = await conn.query(sql, [p.name, p.price, p.category, p.id]);
    conn.release();
    return result.rows[0];
  }

  async delete(id: string): Promise<Product> {
    const conn = await client.connect();
    const sql = 'DELETE FROM products WHERE id=$1 RETURNING *';
    const result = await conn.query(sql, [id]);
    conn.release();
    return result.rows[0];
  }
}
