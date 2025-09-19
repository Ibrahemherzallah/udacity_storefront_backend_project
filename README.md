# Storefront Backend

Backend for the Storefront project, built with **TypeScript**, **Express**, and **PostgreSQL**.  
Provides APIs to manage **products**, **users**, and **orders**.

---

## Prerequisites

- Node.js v18+  
- npm  
- PostgreSQL v12+  

---


## Clone the Project

```bash
git clone 
cd udacity_second_project

---

## Install Dependencies

npm install


---


## Environment Variables

Create a .env file in the project root:

POSTGRES_HOST=127.0.0.1
POSTGRES_DB=storefront_db
POSTGRES_TEST_DB=storefront_test
POSTGRES_USER=postgres
POSTGRES_PASSWORD=12345678
POSTGRES_PORT=5432
ENV=dev
TOKEN_SECRET=BR00
BCRYPT_PASSWORD=speak-friend-and-enter
SALT_ROUNDS=10

---


##  Database Setup


Start PostgreSQL (default port 5432).

Create databases:

-- Connect to PostgreSQL
psql -U postgres

-- Create dev and test databases
CREATE DATABASE storefront_dev;
CREATE DATABASE storefront_test;


Run migrations:

npx db-migrate up  # Dev database
npx db-migrate --env test up  # Test database

Running the Backend
Development Mode
npm run watch


Compiles TypeScript and restarts the server on changes.

Production Mode
npm run build
npm start


---



Default Ports

Backend: http://localhost:3000

Database: PostgreSQL default port 5432


---


API Endpoints


## Products ##

Method	  Endpoint	    Auth	       Description

GET	      /products	     ❌	     List all products
GET	      /product/:id	 ❌	     Get a single product
POST	    /products	     ✅       Create a product
DELETE	  /products/:id	 ✅	 Delete a product

##  Users  ##

Method	  Endpoint	    Auth	       Description

POST	    /users	       ❌	     Create a new user + JWT
GET	      /users	       ✅	     List all users
GET	      /users/:id	   ✅	     Get a single user


##  Orders  ##

Method	  Endpoint	    Auth	       Description

POST	    /orders	       ✅	      Create an order
GET	      /orders	       ✅	      List all orders
GET	      /orders/:id	   ✅        Show a single order
DELETE	  /orders/:id	   ✅	      Delete an order

✅ Auth = JWT Bearer token required.


