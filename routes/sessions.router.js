// routes/sessions.router.js
const express = require('express');
const router = express.Router();
const sessionsController = require('../controllers/sessions.controller');

// Register
router.post('/register', sessionsController.register);

// Login
router.post('/login', sessionsController.login);

// Current (usa la estrategia 'current' que lee la cookie)
router.get('/current', sessionsController.current);

// Logout (opcional)
router.post('/logout', sessionsController.logout);

module.exports = router;