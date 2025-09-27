const Order = require('../models/order.model');

const OrderRepo = {
  create: (data) => Order.create(data),
  findAll: () => Order.find().populate('items.product').lean(),
  findById: (id) => Order.findById(id).populate('items.product'),
  update: (id, update) => Order.findByIdAndUpdate(id, update, { new: true })
};

module.exports = OrderRepo;
