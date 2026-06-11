import styles from '../../modules/store/Catalogo.module.css';
import { Link } from 'react-router-dom';
import { useAuth } from '../../AuthContext.jsx';

export default function Catalog() {
  const { user, logout } = useAuth();

  return (
    <div style={{ padding: '2rem' }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h2>Catálogo de Juegos</h2>
        <div>
          <span>{user?.username} | </span>
          <Link to="/carrito">Ir al Carrito 🛒</Link>
          <button onClick={logout} style={{ marginLeft: '1rem' }}>Salir</button>
        </div>
      </nav>
      
      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
        {/* Aquí mapearías tus juegos */}
        <div style={{ border: '1px solid gray', padding: '1rem' }}>
          <h3>Juego Digital 1</h3>
          <p>$20.00</p>
          <button>Agregar al carrito</button>
        </div>
        <div style={{ border: '1px solid gray', padding: '1rem' }}>
          <h3>Juego Digital 2</h3>
          <p>$35.00</p>
          <button>Agregar al carrito</button>
        </div>
      </div>
    </div>
  );
}