const express = require('express');
const router = express.Router();
const ProductService = require('../../application/services/product.service');
const { authMiddleware, permit } = require('../middlewares/auth.middleware');

router.post('/', authMiddleware, permit('admin','vendedor'), async (req, res, next) => {
  try { const p = await ProductService.createProduct(req.body); res.status(201).json(p); } catch (e) { next(e); }
});

router.get('/', authMiddleware, async (req, res, next) => {
  try { const list = await ProductService.listProducts(); res.json(list); } catch (e) { next(e); }
});

router.get('/:id', authMiddleware, async (req, res, next) => {
  try { const p = await ProductService.getProduct(req.params.id); res.json(p); } catch (e) { next(e); }
});

router.put('/:id', authMiddleware, permit('admin','vendedor'), async (req, res, next) => {
  try { const p = await ProductService.updateProduct(req.params.id, req.body); res.json(p); } catch (e) { next(e); }
});

router.delete('/:id', authMiddleware, permit('admin'), async (req, res, next) => {
  try { await ProductService.deleteProduct(req.params.id); res.status(204).end(); } catch (e) { next(e); }
});

module.exports = router;
