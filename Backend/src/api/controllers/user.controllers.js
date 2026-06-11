import connection from "../../api/database/db.js";
import bcrypt from "bcrypt";
import Users from "../models/user.models.js";

// POST - Registrar un nuevo usuario
export const registerUser = async (req, res) => {
    try 
    {
        const { username, email, password } = req.body;

        // 1. Validar que no falten datos
        if (!username || !email || !password) 
        {
            return res.status(400).json({ 
                message: "Faltan campos obligatorios (username, email, password)." 
            });
        }

        // 2. Verificar si el usuario o email ya existen en la base de datos
        const [existingUser] = await Users.getUserByUsernameOrEmail(username, email);
        
        if (existingUser.length > 0) 
        {
            // Código 409: Conflict
            return res.status(409).json({ 
                message: "El nombre de usuario o el email ya están registrados." 
            });
        }

        // 3. Encriptar la contraseña (Hashing)
        // saltRounds define la complejidad matemática del hash. 10 es el estándar recomendado.
        const saltRounds = 10; 
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // 4. Preparar los datos para el modelo con la contraseña YA encriptada
        const userData = {
            username,
            email,
            password: hashedPassword
        };

        // 5. Insertar en la base de datos
        const [result] = await Users.insertNewUser(userData);

        // Devolvemos status 201 (Created)
        res.status(201).json({
            message: "Usuario registrado con éxito.",
            userId: result.insertId
        });

    } 
    catch (error) 
    {
        console.error("Error al registrar el usuario:", error);
        res.status(500).json({
            message: "Error interno del servidor.",
            error: error.message
        });
    }
}

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Faltan campos obligatorios." });
        }

        // 1. Usamos tu MODELO para buscar al usuario
        const [rows] = await Users.getUserByEmail(email);

        if (rows.length === 0) {
            return res.status(401).json({ message: "Correo electrónico o contraseña incorrectos." });
        }

        const user = rows[0];

        // 2. Comparamos la contraseña usando bcrypt
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({ message: "Correo electrónico o contraseña incorrectos." });
        }

        // 3. Devolvemos la respuesta exitosa
        res.status(200).json({
            message: "Inicio de sesión exitoso.",
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                rol: user.rol
            }
        });

    } catch (error) {
        console.error("Error en el proceso de login:", error);
        res.status(500).json({ message: "Error interno del servidor.", error: error.message });
    }
}