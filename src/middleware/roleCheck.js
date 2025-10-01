// Middleware para verificar el rol de administrador
const User = require('../models/User');

const checkAdmin = async (req, res, next) => {
  try {
    // Verificar que el usuario esté autenticado
    if (!req.user) {
      return res.status(401).json({ 
        success: false, 
        message: 'Usuario no autenticado.' 
      });
    }

    // Obtener información del usuario desde la base de datos
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'Usuario no encontrado.' 
      });
    }

    // Verificar si el usuario tiene rol de administrador
    if (user.role !== 'admin') {
      return res.status(403).json({ 
        success: false, 
        message: 'Acceso denegado. Se requiere rol de administrador.' 
      });
    }

    // Si es administrador, continuar con la siguiente función
    next();
  } catch (error) {
    return res.status(500).json({ 
      success: false, 
      message: 'Error al verificar el rol de administrador.' 
    });
  }
};

module.exports = checkAdmin;