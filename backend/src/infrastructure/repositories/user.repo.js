const User = require('../models/user.model');

const UserRepo = {
  findByUsername: (username) => User.findOne({ username }),
  findById: (id) => User.findById(id),
  create: (data) => User.create(data)
};

module.exports = UserRepo;
