import express from 'express';
import { createOrder, getOrders, cancelOrder } from '../controllers/orderController.js';

const router = express.Router();

router.get('/', getOrders);
router.post('/', createOrder);
router.delete('/:id', cancelOrder);

export default router;