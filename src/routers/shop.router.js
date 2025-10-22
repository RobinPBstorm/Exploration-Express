import { Router } from 'express';
import shopController from '../controllers/shop.controller.js';

const shopRouter = Router();

shopRouter.route('/')
    .get(shopController.getAll)
    .post(shopController.add);

shopRouter.route('/:shopId')
    .get(shopController.getById)
    .delete(shopController.delete)
    .put(shopController.update)
    .patch(shopController.patch);

shopRouter.route('/:shopId/product')
    .get(shopController.getProducts);

shopRouter.route('/:shopId/product/:productId')
    .post(shopController.addProduct);

export default shopRouter;