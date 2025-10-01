// Configuración de la base de datos Supabase
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

// Configuración de Supabase
const supabaseUrl = process.env.DB_HOST;
const supabaseKey = process.env.DB_PASSWORD;

// Crear cliente de Supabase
const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = supabase;