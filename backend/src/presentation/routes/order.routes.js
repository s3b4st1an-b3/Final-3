const express = require('express');
const router = express.Router();
const OrderService = require('../../application/services/order.service');
const { authMiddleware, permit } = require('../middlewares/auth.middleware');

router.post('/', authMiddleware, permit('admin','vendedor'), async (req, res, next) => {
  try {
    const { items } = req.body; // items: [{ productId, quantity }]
    const order = await OrderService.createOrder(req.user.id, items);
    res.status(201).json(order);
  } catch (e) { next(e); }
});

router.get('/', authMiddleware, permit('admin','vendedor'), async (req, res, next) => {
  try { const list = await OrderService.listOrders(); res.json(list); } catch (e) { next(e); }
});

router.get('/:id', authMiddleware, permit('admin','vendedor'), async (req, res, next) => {
  try { const o = await OrderService.getOrder(req.params.id); res.json(o); } catch (e) { next(e); }
});

router.put('/:id/cancel', authMiddleware, permit('admin','vendedor'), async (req, res, next) => {
  try {
    const o = await OrderService.cancelOrder(req.params.id);
    res.json(o);
  } catch (e) { next(e); }
});

module.exports = router;
