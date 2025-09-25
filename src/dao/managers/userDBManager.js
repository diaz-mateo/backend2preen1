// src/dao/managers/userDBManager.js
const User = require('../models/userModel');
const Cart = require('../models/cartModel');
const bcrypt = require('bcrypt');

module.exports = {
  createUser: async ({ first_name, last_name, email, age, password, role = 'user' }) => {
    try {
      // validar existencia de email
      const exists = await User.findOne({ email }).lean();
      if (exists) throw new Error('Email ya registrado');

      // crear carrito para el usuario (opcional)
      const newCart = new Cart({ products: [] });
      await newCart.save();

      // encriptar contraseña con hashSync
      const hashed = bcrypt.hashSync(password, 10);

      const newUser = await User.create({
        first_name,
        last_name,
        email,
        age,
        password: hashed,
        cart: newCart._id,
        role
      });

      // devolver usuario sin password
      const obj = newUser.toObject();
      delete obj.password;
      return obj;
    } catch (err) {
      throw new Error(err.message);
    }
  },

  getUserByEmail: async (email) => {
    return await User.findOne({ email }).populate('cart').lean();
  },

  getUserById: async (id) => {
    const u = await User.findById(id).populate('cart').lean();
    if (!u) return null;
    delete u.password;
    return u;
  }
};