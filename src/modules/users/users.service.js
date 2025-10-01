// Servicio para el módulo de usuarios
const User = require('../../models/User');
const PasswordUtils = require('../../utils/passwordUtils');

class UserService {
  // Obtener todos los usuarios
  static async getAllUsers() {
    try {
      const users = await User.findAll();
      
      // Remover contraseñas de la respuesta
      return users.map(user => {
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
      });
    } catch (error) {
      throw new Error(error.message);
    }
  }

  // Obtener usuario por ID
  static async getUserById(id) {
    try {
      const user = await User.findById(id);
      
      if (!user) {
        throw new Error('Usuario no encontrado');
      }
      
      // Remover contraseña de la respuesta
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    } catch (error) {
      throw new Error(error.message);
    }
  }

  // Actualizar usuario
  static async updateUser(id, userData) {
    try {
      // Si se está actualizando la contraseña, hashearla
      if (userData.password) {
        // Verificar fortaleza de contraseña
        if (!PasswordUtils.isStrongPassword(userData.password)) {
          throw new Error('La contraseña no cumple con los requisitos de seguridad');
        }
        
        userData.password = await PasswordUtils.hashPassword(userData.password);
      }
      
      const user = await User.update(id, userData);
      
      // Remover contraseña de la respuesta
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    } catch (error) {
      throw new Error(error.message);
    }
  }

  // Eliminar usuario
  static async deleteUser(id) {
    try {
      const result = await User.delete(id);
      return result;
    } catch (error) {
      throw new Error(error.message);
    }
  }
}

module.exports = UserService;