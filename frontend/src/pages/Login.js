import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await authAPI.login(form);
      localStorage.setItem('token', res.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Error al iniciar sesión');
    }
  };

  return (
    <div className="container">
      <div className="card" style={{maxWidth:400, margin:'40px auto'}}>
        <h2>Iniciar Sesión</h2>
        {error && <p style={{color:'#dc2626'}}>{error}</p>}
        <form onSubmit={submit}>
          <input name="email" type="email" placeholder="Email" required onChange={handleChange} className="mb-2" />
          <input name="password" type="password" placeholder="Contraseña" required onChange={handleChange} className="mb-2" />
          <button className="btn-primary" style={{width:'100%'}}>Entrar</button>
        </form>
        <p className="mt-2"><a href="/register">Crear cuenta</a></p>
      </div>
    </div>
  );
}
