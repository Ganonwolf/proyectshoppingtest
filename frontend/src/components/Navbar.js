import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div><strong>Sports Cart</strong></div>
      <div>
        <Link to="/">Catálogo</Link>
        {token ? (
          <>
            <Link to="/cart">Carrito</Link>
            <Link to="/orders">Órdenes</Link>
            <Link to="/profile">Perfil</Link>
            <button className="btn-danger" style={{padding:'6px 12px'}} onClick={logout}>Salir</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Registro</Link>
          </>
        )}
      </div>
    </nav>
  );
}
