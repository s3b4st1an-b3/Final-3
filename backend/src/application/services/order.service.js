const mongoose = require('mongoose');
const OrderRepo = require('../../infrastructure/repositories/order.repo');
const Product = require('../../infrastructure/models/product.model');

const OrderService = {
  createOrder: async (userId, items) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
      const productIds = items.map(i => i.productId);
      const products = await Product.find({ _id: { $in: productIds } }).session(session);
      const map = new Map(products.map(p => [p._id.toString(), p]));

      let total = 0;
      const orderItems = [];

      for (const it of items) {
        const p = map.get(it.productId);
        if (!p) throw new Error(`Producto no encontrado: ${it.productId}`);
        if (p.stock < it.quantity) throw new Error(`Stock insuficiente para ${p.name}`);
        p.stock -= it.quantity;
        await p.save({ session });

        orderItems.push({
          product: p._id,
          quantity: it.quantity,
          priceAtSale: p.price
        });
        total += p.price * it.quantity;
      }

      const orderDoc = await OrderRepo.create({
        items: orderItems,
        total,
        createdBy: userId
      });

      await session.commitTransaction();
      session.endSession();
      return orderDoc;
    } catch (err) {
      await session.abortTransaction();
      session.endSession();
      throw err;
    }
  },

  listOrders: async () => OrderRepo.findAll(),

  getOrder: async (id) => OrderRepo.findById(id),

  cancelOrder: async (orderId) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
      const order = await OrderRepo.findById(orderId);
      if (!order) throw new Error('Orden no encontrada');
      if (order.status === 'CANCELLED') throw new Error('Orden ya está cancelada');

      for (const it of order.items) {
        const productId = it.product._id ? it.product._id : it.product;
        const p = await Product.findById(productId).session(session);
        if (!p) throw new Error(`Producto no encontrado: ${productId}`);
        p.stock += it.quantity;
        await p.save({ session });
      }

      order.status = 'CANCELLED';
      await order.save({ session });

      await session.commitTransaction();
      session.endSession();
      return order;
    } catch (err) {
      await session.abortTransaction();
      session.endSession();
      throw err;
    }
  }
};

module.exports = OrderService;
