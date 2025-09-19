import express, { Request, Response } from 'express'
import bodyParser from 'body-parser'
import cors from 'cors'
import { Product } from './models/product.model'
import products_routes from './handlers/products.routes'
import users_routes from './handlers/users.routes'
import orders_routes from './handlers/orders.routes';

const app: express.Application = express()
const address: string = "http://localhost:3000"

app.use(cors())
app.use(bodyParser.json())


app.get('/', function (req: Request, res: Response) {
    res.send('Hello World!')
})


products_routes(app);
users_routes(app);
orders_routes(app);


app.listen(3000, function () {
    console.log(`starting app on: ${address}`)
})

export default app;

