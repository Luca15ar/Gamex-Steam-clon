import { useState } from 'react';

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
    
    try {
      // Asegúrate de usar el puerto correcto donde corre tu API (ej: 3000)
      const response = await fetch('http://localhost:3000/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData) // Convertimos el objeto a texto JSON
      });

      const data = await response.json();

      if (response.ok) {
        setMensaje('✅ ' + data.message);
      } else {
        setMensaje('❌ Error: ' + data.message);
      }
    } catch (error) {
      setMensaje(error + '❌ Error de conexión con el servidor.');
    }
  };

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h2>Crear Cuenta</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', width: '300px', margin: '0 auto', gap: '1rem' }}>
        <input 
          type="text" 
          name="username" 
          placeholder="Usuario" 
          onChange={handleChange} 
          required 
        />
        <input 
          type="email" 
          name="email" 
          placeholder="Correo electrónico" 
          onChange={handleChange} 
          required 
        />
        <input 
          type="password" 
          name="password" 
          placeholder="Contraseña" 
          onChange={handleChange} 
          required 
        />
        <button type="submit">Registrarse</button>
      </form>
      
      {/* Mostramos el mensaje de éxito o error del backend */}
      {mensaje && <p style={{ marginTop: '1rem', fontWeight: 'bold' }}>{mensaje}</p>}
    </div>
  );
}