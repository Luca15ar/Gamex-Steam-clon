import styles from '../styles/Login.module.css';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import Register from '../views/Registro.jsx';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  // Estado para capturar lo que el usuario escribe
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  
  // Estado para mostrar errores (ej. "Contraseña incorrecta")
  const [mensaje, setMensaje] = useState('');

  // Estado para mostrar un mensaje de error específico si las credenciales son incorrectas
  const [errorCredenciales, setErrorCredenciales] = useState(false);

  // Función que actualiza el estado en tiempo real
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    if (mensaje) 
    {
      setMensaje('');
      setErrorCredenciales(false);
    }
  };

  // La comunicación con el Backend
  const handleLogin = async (e) => {
    e.preventDefault();
    
    try 
    {
      // Apuntamos a la ruta de la API
      const response = await fetch('http://localhost:3000/api/users/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) 
      {
        // Si el backend dice que todo está bien, guardamos los datos reales del usuario
        login(data.user); 
        navigate('/'); // Redirige al catálogo
      } 
      else 
      {
        // Si el correo o clave están mal, mostramos el error del backend
        setMensaje(data.message);

        if (response.status === 401 || response.status === 400) 
        {
          setErrorCredenciales(true);
        }
      }
    } 
    catch (error) 
    {
      setMensaje('❌ Error de conexión con el servidor.');
      setErrorCredenciales(false);
    }
  };

  return (
    <div className={styles.loginContainer}>
      <h2>Iniciar sesión</h2>
      
      <form className={styles.loginForm} onSubmit={handleLogin}>
        <div className={styles.inputGrupo}>
          <label htmlFor="email">Correo electrónico</label>
          <input 
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{ 
              borderColor: errorCredenciales ? '#ff4d4f' : undefined,
              outlineColor: errorCredenciales ? '#ff4d4f' : undefined,
              borderRadius: errorCredenciales ? '4px' : undefined
            }}
          />
        </div>
        <div className={styles.inputGrupo}>
          <label htmlFor="password">Contraseña</label>
          <input 
            type="password" 
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            style={{ 
              borderColor: errorCredenciales ? '#ff4d4f' : undefined,
              outlineColor: errorCredenciales ? '#ff4d4f' : undefined,
              borderRadius: errorCredenciales ? '4px' : undefined
            }}
          />
        </div>
        
        <div className={styles.loginBtnContainer}>
          <button className={styles.loginBtn} type="submit">Iniciar sesión</button>
        </div>

        <div className={styles.errorMensajeContainer}>
          {mensaje && errorCredenciales && (<p>{mensaje}</p>)}
        </div>
      </form>

      {mensaje && !errorCredenciales && (<p>{mensaje}</p>)}

      <h5>¿No tenés cuenta? <Link to="/register">Registrate aquí.</Link></h5>
    </div>
  );
}