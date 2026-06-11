import styles from '../modules/Registro.module.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Login from '../views/Login.jsx';

export default function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [mensaje, setMensaje] = useState('');

  // Esta función actualiza el estado cada vez que el usuario escribe algo
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try 
    {
      // Asegúrate de usar el puerto correcto donde corre tu API (ej: 3000)
      const response = await fetch('http://localhost:3000/api/users/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData) // Convertimos el objeto a texto JSON
      });

      const data = await response.json();

      if (response.ok) 
      {
        setMensaje(data.message);
      }
      else 
      {
        setMensaje(data.message);
      }
    } 
    catch (error) 
    {
      setMensaje(error + '❌ Error de conexión con el servidor.');
    }
  };

  return (
    <div className={styles.registroContainer}>
      <h2>Crear cuenta</h2>
      <form className={styles.registroForm} onSubmit={handleSubmit}>
        <div className={styles.inputGrupo}>
          <label htmlFor="username">Usuario</label>
          <input 
            type="text" 
            name="username" 
            onChange={handleChange} 
            required 
          />
        </div>
        <div className={styles.inputGrupo}>
          <label htmlFor="email">Correo electrónico</label>
          <input 
            type="email" 
            name="email" 
            onChange={handleChange} 
            required 
          />
        </div>
        <div className={styles.inputGrupo}>
          <label htmlFor="password">Contraseña</label>
          <input 
            type="password" 
            name="password" 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className={styles.registroBtnContainer}>
          <button className={styles.registroBtn} type="submit">Registrarse</button>
        </div>
      </form>
      
      <h5>¿Ya tenés cuenta? <Link to="/login">Iniciá sesión.</Link></h5>
      {/* Mostramos el mensaje de éxito o error del backend */}
      {mensaje && <p style={{ marginTop: '1rem', fontWeight: 'bold' }}>{mensaje}</p>}
    </div>
  );
}