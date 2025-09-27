const express = require('express');
const router = express.Router();
const AuthService = require('../../application/services/auth.service');

router.post('/register', async (req, res, next) => {
  try {
    const { username, password, role } = req.body;
    const user = await AuthService.register({ username, password, role });
    res.status(201).json(user);
  } catch (err) { next(err); }
});

router.post('/login', async (req, res, next) => {
  try {
    const { username, password } = req.body;
    const result = await AuthService.login({ username, password });
    res.json(result);
  } catch (err) { next(err); }
});



module.exports = router;
