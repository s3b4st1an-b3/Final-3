const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const UserRepo = require('../../infrastructure/repositories/user.repo');

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

const AuthService = {
  register: async ({ username, password, role }) => {
    const existing = await UserRepo.findByUsername(username);
    if (existing) throw new Error('Usuario ya existe');
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);
    const user = await UserRepo.create({ username, passwordHash, role });
    return { id: user._id, username: user.username, role: user.role };
  },

  login: async ({ username, password }) => {
    const user = await UserRepo.findByUsername(username);
    if (!user) throw new Error('Credenciales inválidas');
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) throw new Error('Credenciales inválidas');
    const token = jwt.sign({ sub: user._id, role: user.role, username: user.username }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    return { token, user: { id: user._id, username: user.username, role: user.role } };
  }
};

module.exports = AuthService;
