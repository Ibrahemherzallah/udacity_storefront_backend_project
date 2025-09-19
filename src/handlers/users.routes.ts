import express, { Request, Response } from 'express';
import { User, UserStore } from '../models/user.model';
import verifyAuthToken from '../middlewares/verifyAuthToken';
import jwt from 'jsonwebtoken';

const store = new UserStore();

const index = async (_req: Request, res: Response) => {
  try {
    const users = await store.index();
    res.json(users);
  } catch (err) {
    res.status(400).json(err);
  }
};

const show = async (req: Request, res: Response) => {
  try {
    const user = await store.show(req.params.id);
    res.json(user);
  } catch (err) {
    res.status(404).json(err);
  }
};

const create = async (req: Request, res: Response) => {
  try {
    const user: User = {
      first_name: req.body.first_name,
      last_name: req.body.last_name,
      password: req.body.password,
    };
    console.log("the user is : ", user);

    const newUser = await store.create(user);
    console.log("the new user is : ", newUser);
    const token = jwt.sign(
      { user: newUser },
      process.env.TOKEN_SECRET as string
    );

    res.json({
      user: newUser,  
      token,
    });
  } catch (err) {
    res.status(400).json(err);
  }
};

const users_routes = (app: express.Application) => {
  app.get('/users', verifyAuthToken, index);
  app.get('/users/:id', verifyAuthToken, show);
  app.post('/users', create); 
};

export default users_routes;
