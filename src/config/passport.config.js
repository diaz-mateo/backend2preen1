// src/config/passport.config.js
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const JwtStrategy = require('passport-jwt').Strategy;
const ExtractJwt = require('passport-jwt').ExtractJwt;
const UserModel = require('../dao/models/userModel');
const bcrypt = require('bcrypt');

const JWT_SECRET = process.env.JWT_SECRET || 'mi_clave_jwt_super_secreta';
const COOKIE_NAME = process.env.COOKIE_NAME || 'token';

// Estrategia local para login (email + password)
passport.use('login', new LocalStrategy(
  { usernameField: 'email', passwordField: 'password', session: false },
  async (email, password, done) => {
    try {
      const user = await UserModel.findOne({ email });
      if (!user) return done(null, false, { message: 'Usuario no encontrado' });

      const match = bcrypt.compareSync(password, user.password);
      if (!match) return done(null, false, { message: 'Contraseña incorrecta' });

      // devolver user (sin password)
      const u = user.toObject();
      delete u.password;
      return done(null, u);
    } catch (err) {
      return done(err);
    }
  }
));

// Extractor de cookie personalizado
const cookieExtractor = (req) => {
  let token = null;
  if (req && req.cookies) token = req.cookies[COOKIE_NAME];
  return token;
};

// Estrategia "current" — extrae token desde la cookie y devuelve el usuario
const opts = {
  jwtFromRequest: cookieExtractor,
  secretOrKey: JWT_SECRET,
  passReqToCallback: false
};

passport.use('current', new JwtStrategy(opts, async (payload, done) => {
  try {
    // payload contiene lo que firmaste (ej: { id, email, role, iat, exp })
    const user = await UserModel.findById(payload.id).populate('cart').lean();
    if (!user) return done(null, false, { message: 'Usuario no encontrado' });

    delete user.password;
    return done(null, user);
  } catch (err) {
    return done(err, false);
  }
}));

module.exports = passport;