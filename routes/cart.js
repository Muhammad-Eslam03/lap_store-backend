import express from 'express';
const router = express.Router();
import cartController from '../controllers/cartController.js';
import auth from '../middleware/auth.js';

router.use(auth);

router.get('/', cartController.getCart);
router.post('/add', cartController.addToCart);
router.put('/update', cartController.updateCartItem);
router.delete('/remove/:productId', cartController.removeFromCart);
router.delete('/clear', cartController.clearCart);

export default router;