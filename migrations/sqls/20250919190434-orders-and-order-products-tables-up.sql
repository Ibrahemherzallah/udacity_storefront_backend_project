/* Replace with your SQL commands */

CREATE TABLE orders (
   id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
     status VARCHAR(20) NOT NULL 
);

CREATE TABLE order_products (
   id SERIAL PRIMARY KEY,
    order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
     product_id INTEGER NOT NULL, quantity INTEGER NOT NULL
);