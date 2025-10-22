import Router from 'express';
import productRouter from './product.router.js';
import shopRouter from './shop.router.js';
import categoryRouter from './category.router.js';
import demoRouter from './demo.router.js';

const apiRouter = Router();

apiRouter.use('/demo', demoRouter);
apiRouter.use('/api/product',productRouter);
apiRouter.use('/api/shop',shopRouter);
apiRouter.use('/api/category',categoryRouter);

export default apiRouter;