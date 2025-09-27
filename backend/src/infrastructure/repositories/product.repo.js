const Product = require('../models/product.model');

const ProductRepo = {
  create: (data) => Product.create(data),
  findAll: () => Product.find().lean(),
  findById: (id) => Product.findById(id),
  update: (id, data) => Product.findByIdAndUpdate(id, data, { new: true }),
  delete: (id) => Product.findByIdAndDelete(id)
};

module.exports = ProductRepo;
