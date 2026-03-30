import express from 'express';
const router = express.Router();
import orderController from '../controllers/orderController.js';
import auth from '../middleware/auth.js';

router.use(auth)

router.post('/', orderController.createOrder)
router.get('/', orderController.getUserOrders)
router.get('/:id', orderController.getOrderById)

export default router;