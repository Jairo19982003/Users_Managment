// Servicio para el módulo de autenticación
const jwt = require('jsonwebtoken');
const User = require('../../models/User');
const PasswordUtils = require('../../utils/passwordUtils');
require('dotenv').config();

class AuthService {
  // Registrar un nuevo usuario
  static async register(userData) {
    try {
      // Verificar si el usuario ya existe
      const existingUser = await User.findByEmail(userData.email);
      if (existingUser) {
        throw new Error('El usuario con este email ya existe');
      }

      // Verificar fortaleza de contraseña
      if (!PasswordUtils.isStrongPassword(userData.password)) {
        throw new Error('La contraseña no cumple con los requisitos de seguridad');
      }

      // Hashear la contraseña
      const hashedPassword = await PasswordUtils.hashPassword(userData.password);

      // Crear usuario
      const user = await User.create({
        email: userData.email,
        password: hashedPassword,
        role: userData.role || 'user'
      });

      // Generar token JWT
      const token = this.generateToken(user);

      // Retornar usuario sin la contraseña y el token
      const { password, ...userWithoutPassword } = user;
      return {
        success: true,
        user: userWithoutPassword,
        token
      };
    } catch (error) {
      throw new Error(error.message);
    }
  }

  // Iniciar sesión
  static async login(email, password) {
    try {
      // Verificar si el usuario existe
      const user = await User.findByEmail(email);
      if (!user) {
        throw new Error('Credenciales inválidas');
      }

      // Verificar contraseña
      const isPasswordValid = await PasswordUtils.verifyPassword(password, user.password);
      if (!isPasswordValid) {
        throw new Error('Credenciales inválidas');
      }

      // Generar token JWT
      const token = this.generateToken(user);

      // Retornar usuario sin la contraseña y el token
      const { password: userPassword, ...userWithoutPassword } = user;
      return {
        success: true,
        user: userWithoutPassword,
        token
      };
    } catch (error) {
      throw new Error(error.message);
    }
  }

  // Generar token JWT
  static generateToken(user) {
    const payload = {
      id: user.id,
      email: user.email,
      role: user.role
    };

    return jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '24h'
    });
  }

  // Verificar token
  static verifyToken(token) {
    try {
      return jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      throw new Error('Token inválido o expirado');
    }
  }
}

module.exports = AuthService;