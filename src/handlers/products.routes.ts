import express, { Request, Response } from 'express'
import { Product, ProductStore } from '../models/product.model';
import verifyAuthToken from '../middlewares/verifyAuthToken';
const store = new ProductStore();

const index = async (_req: Request, res: Response) => {
    try {
        const products = await store.index();
        console.log("the products is : ", products);
        res.json(products);
    } catch (err) {
        res.status(400)
        res.json(err)
    } 
}


const show = async (req: Request, res: Response) => {
  try {
    const product = await store.show(req.params.id);
    res.json(product);
  } catch (err) {
    res.status(404).json(err);
  }
}

const create = async (req: Request, res: Response) => {
    try {
        const product: Product = {
          name: req.body.name,
          price: req.body.price,
          category: req.body.category
        }
        const newProduct = await store.create(product)
        res.json(newProduct)
    } catch(err) {
        res.status(400).json(err)
    }
}

const destroy = async (req: Request, res: Response) => {
  try {
    const deleted = await store.delete(req.params.id);
    res.json(deleted);
  } catch (err) {
    res.status(400).json(err);
  }
}


const products_routes = (app: express.Application) => {
    app.get('/products', index); 
    app.get('/product/:id', show)
    app.post('/products',verifyAuthToken, create)
    app.delete('/products/:id', destroy)
}

export default products_routes;