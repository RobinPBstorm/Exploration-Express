import { Router } from 'express';
import categoryController from '../controllers/category.controller.js';

const categoryRouter = Router();

categoryRouter.route('/')
    .get(categoryController.getAll)
    .post(categoryController.add);

categoryRouter.route('/:categoryId')
    .get(categoryController.getById)
    .delete(categoryController.delete)
    .put(categoryController.update)
    .patch(categoryController.patch);

categoryRouter.route('/:categoryId/product')
    .get(categoryController.getProducts);

categoryRouter.route('/:categoryId/product/:productId')
    .post(categoryController.addProduct);

export default categoryRouter;