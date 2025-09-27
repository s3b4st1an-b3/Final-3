const ProductRepo = require('../../infrastructure/repositories/product.repo');

const ProductService = {
  createProduct: async (data) => ProductRepo.create(data),
  listProducts: async () => ProductRepo.findAll(),
  getProduct: async (id) => ProductRepo.findById(id),
  updateProduct: async (id, data) => ProductRepo.update(id, data),
  deleteProduct: async (id) => ProductRepo.delete(id)
};

module.exports = ProductService;
