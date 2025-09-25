// src/dao/models/userModel.js
const { Schema, model, Types } = require('mongoose');

const userSchema = new Schema({
  first_name: { type: String, required: true, trim: true },
  last_name:  { type: String, required: true, trim: true },
  email:      { type: String, required: true, unique: true, trim: true, lowercase: true },
  age:        { type: Number, default: null },
  password:   { type: String, required: true }, // hash almacenado
  cart:       { type: Types.ObjectId, ref: 'Cart' },
  role:       { type: String, enum: ['user','admin'], default: 'user' }
}, { timestamps: true });

// índices opcionales
userSchema.index({ email: 1 });

module.exports = model('User', userSchema);