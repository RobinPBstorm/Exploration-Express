import { Router } from 'express';
import productController from '../controllers/product.controller.js';

const productRouter = Router();

productRouter.route('/api/product')
    .get(productController.getAll)
    .post(productController.add);

productRouter.route('/api/product/:id')
    .get(productController.getById)
    .delete(productController.delete)
    .put(productController.update);

export default productRouter;