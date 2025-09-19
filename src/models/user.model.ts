import client from "./database";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
dotenv.config();
const { BCRYPT_PASSWORD, SALT_ROUNDS } = process.env;

export type User = {
  id?: string;
  first_name: string;
  last_name: string;
  password: string;
};

export class UserStore {
  async index(): Promise<User[]> {
    const conn = await client.connect();
    const sql = "SELECT * FROM users";
    const result = await conn.query(sql);
    conn.release();
    return result.rows;
  }

  async show(id: string): Promise<User> {
    const conn = await client.connect();
    const sql = "SELECT * FROM users WHERE id=$1";
    const result = await conn.query(sql, [id]);
    conn.release();
    return result.rows[0];
  }

  async create(u: User): Promise<User> {
    const conn = await client.connect();
    const sql = "INSERT INTO users (first_name, last_name, password) VALUES ($1, $2, $3) RETURNING *";
    const hash = bcrypt.hashSync(
      u.password + BCRYPT_PASSWORD,
      parseInt(SALT_ROUNDS as string)
    );
    const result = await conn.query(sql, [u.first_name, u.last_name, hash]);
    const user = result.rows[0];
    conn.release();
    return user;
  }
}