// Controlador para el módulo de usuarios
const UserService = require('./users.service');

class UserController {
  // Obtener todos los usuarios
  static async getAllUsers(req, res) {
    try {
      const users = await UserService.getAllUsers();
      return res.status(200).json({
        success: true,
        users
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Obtener usuario por ID
  static async getUserById(req, res) {
    try {
      const { id } = req.params;
      const user = await UserService.getUserById(id);
      
      return res.status(200).json({
        success: true,
        user
      });
    } catch (error) {
      if (error.message === 'Usuario no encontrado') {
        return res.status(404).json({
          success: false,
          message: error.message
        });
      }
      
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Actualizar usuario
  static async updateUser(req, res) {
    try {
      const { id } = req.params;
      const userData = req.body;
      
      // Verificar que el usuario no pueda cambiar su propio rol a menos que sea admin
      if (req.user && req.user.id === id && userData.role && req.user.role !== 'admin') {
        return res.status(403).json({
          success: false,
          message: 'No tienes permiso para cambiar tu propio rol'
        });
      }
      
      const user = await UserService.updateUser(id, userData);
      
      return res.status(200).json({
        success: true,
        user
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Eliminar usuario
  static async deleteUser(req, res) {
    try {
      const { id } = req.params;
      
      // Verificar que el usuario no pueda eliminarse a sí mismo
      if (req.user && req.user.id === id) {
        return res.status(403).json({
          success: false,
          message: 'No puedes eliminarte a ti mismo'
        });
      }
      
      const result = await UserService.deleteUser(id);
      
      return res.status(200).json({
        success: true,
        message: 'Usuario eliminado exitosamente'
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = UserController;