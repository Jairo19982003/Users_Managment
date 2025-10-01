// Modelo de usuario
const supabase = require('../config/database');

class User {
  constructor(data) {
    this.id = data.id;
    this.email = data.email;
    this.password = data.password;
    this.role = data.role || 'user'; // Rol por defecto
    this.created_at = data.created_at || new Date().toISOString();
  }

  // Crear un nuevo usuario
  static async create(userData) {
    const { data, error } = await supabase
      .from('users')
      .insert([
        {
          email: userData.email,
          password: userData.password,
          role: userData.role || 'user'
        }
      ])
      .select();

    if (error) {
      throw new Error(error.message);
    }

    return new User(data[0]);
  }

  // Encontrar usuario por email
  static async findByEmail(email) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();

    if (error) {
      return null;
    }

    return new User(data);
  }

  // Encontrar usuario por ID
  static async findById(id) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      return null;
    }

    return new User(data);
  }

  // Actualizar usuario
  static async update(id, userData) {
    const { data, error } = await supabase
      .from('users')
      .update(userData)
      .eq('id', id)
      .select();

    if (error) {
      throw new Error(error.message);
    }

    return new User(data[0]);
  }

  // Eliminar usuario
 static async delete(id) {
    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', id);

    if (error) {
      throw new Error(error.message);
    }

    return true;
  }

  // Obtener todos los usuarios
  static async findAll() {
    const { data, error } = await supabase
      .from('users')
      .select('*');

    if (error) {
      throw new Error(error.message);
    }

    return data.map(user => new User(user));
  }
}

module.exports = User;