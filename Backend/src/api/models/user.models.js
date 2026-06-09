import connection from "../database/db.js";

// Buscar un usuario por su email o su nombre de usuario
const getUserByUsernameOrEmail = async (username, email) => {
    let sql = `SELECT * FROM usuarios WHERE username = ? OR email = ?`;
    return await connection.query(sql, [username, email]);
}

// Buscar un usuario por su email (para el login)
const getUserByEmail = async (email) => {
    let sql = `SELECT * FROM usuarios WHERE email = ?`;
    return await connection.query(sql, [email]);
}

// Insertar un nuevo usuario en la base de datos
const insertNewUser = async (userData) => {
    let { username, email, password } = userData;

    // 'password' llega encriptada desde el controlador.
    let sql = `INSERT INTO usuarios (username, email, password) VALUES (?, ?, ?)`;
    
    return await connection.query(sql, [username, email, password]);
}

// Exportamos las funciones para que puedan ser usadas en los controladores
export default {
    getUserByUsernameOrEmail,
    getUserByEmail,
    insertNewUser
}