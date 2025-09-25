// controllers/sessions.controller.js
const jwt = require('jsonwebtoken');
const userManager = require('../src/dao/managers/userDBManager');
const passport = require('../src/config/passport.config');

const JWT_SECRET = process.env.JWT_SECRET || 'mi_clave_jwt_super_secreta';
const COOKIE_NAME = process.env.COOKIE_NAME || 'token';
const EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h';

exports.register = async (req, res) => {
  try {
    const { first_name, last_name, email, age, password } = req.body;
    if (!first_name || !last_name || !email || !password) {
      return res.status(400).json({ status: 'error', message: 'Faltan campos obligatorios' });
    }
    const user = await userManager.createUser({ first_name, last_name, email, age, password });
    res.status(201).json({ status: 'success', payload: user });
  } catch (err) {
    res.status(400).json({ status: 'error', message: err.message });
  }
};

// Login usando passport 'login' strategy
exports.login = (req, res, next) => {
  passport.authenticate('login', { session: false }, (err, user, info) => {
    if (err) return res.status(500).json({ status: 'error', message: err.message });
    if (!user) return res.status(401).json({ status: 'error', message: info?.message || 'No autorizado' });

    // firmar JWT
    const token = jwt.sign({
      id: user._id,
      email: user.email,
      role: user.role
    }, JWT_SECRET, { expiresIn: EXPIRES_IN });

    // enviar cookie (httpOnly)
    res.cookie(COOKIE_NAME, token, {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 // 1 hora (o según expires)
    });

    // devolver usuario (sin password)
    res.json({ status: 'success', payload: user });
  })(req, res, next);
};

// Ruta /current — valida cookie JWT mediante estrategia 'current'
exports.current = (req, res, next) => {
  passport.authenticate('current', { session: false }, (err, user, info) => {
    if (err) return res.status(500).json({ status: 'error', message: err.message });
    if (!user) return res.status(401).json({ status: 'error', message: 'No autenticado' });

    res.json({ status: 'success', payload: user });
  })(req, res, next);
};

// Opcional: logout (borrar cookie)
exports.logout = (req, res) => {
  res.clearCookie(COOKIE_NAME);
  res.json({ status: 'success', message: 'Sesión cerrada' });
};