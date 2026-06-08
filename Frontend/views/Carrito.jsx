import { Link } from 'react-router-dom';

export default function Cart() {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>Tu Carrito de Compras</h2>
      <Link to="/">← Volver al catálogo</Link>
      
      <div style={{ marginTop: '2rem' }}>
        <p>Aún no hay juegos en tu carrito.</p>
        <button disabled>Proceder al pago</button>
      </div>
    </div>
  );
}