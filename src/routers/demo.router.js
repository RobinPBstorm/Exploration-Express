import express from 'express';
import demoController from '../controllers/demo.controller.js';

const demoRouter = express.Router();

demoRouter.get('/hello',demoController.hello);
demoRouter.get('/now',demoController.now);

export default demoRouter;