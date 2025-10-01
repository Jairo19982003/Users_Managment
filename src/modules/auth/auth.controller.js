// Controlador para el módulo de autenticación
const AuthService = require('./auth.service');

class AuthController {
  // Registrar un nuevo usuario
  static async register(req, res) {
    try {
      const userData = req.body;
      const result = await AuthService.register(userData);
      
      return res.status(201).json(result);
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // Iniciar sesión
  static async login(req, res) {
    try {
      const { email, password } = req.body;
      const result = await AuthService.login(email, password);
      
      return res.status(200).json(result);
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: error.message
      });
    }
  }

  // Verificar token
  static async verifyToken(req, res) {
    try {
      // Si llega a este punto, el middleware de autenticación ya verificó el token
      return res.status(200).json({
        success: true,
        user: req.user
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Error al verificar el token'
      });
    }
  }
}

module.exports = AuthController;