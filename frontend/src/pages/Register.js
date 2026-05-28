import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';

export default function Register() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', shippingAddress: '', email: '', birthDate: '', password: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const birth = new Date(form.birthDate);
    const age = new Date().getFullYear() - birth.getFullYear();
    if (age < 18) { setError('Debes ser mayor de 18 años'); return; }
    try {
      await authAPI.register(form);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Error al registrar');
    }
  };

  return (
    <div className="container">
      <div className="card" style={{maxWidth:450, margin:'30px auto'}}>
        <h2>Registro</h2>
        {error && <p style={{color:'#dc2626'}}>{error}</p>}
        <form onSubmit={submit}>
          <input name="firstName" placeholder="Nombres" required onChange={handleChange} className="mb-2" />
          <input name="lastName" placeholder="Apellidos" required onChange={handleChange} className="mb-2" />
          <input name="shippingAddress" placeholder="Dirección de envío" required onChange={handleChange} className="mb-2" />
          <input name="email" type="email" placeholder="Email" required onChange={handleChange} className="mb-2" />
          <input name="birthDate" type="date" required onChange={handleChange} className="mb-2" />
          <input name="password" type="password" placeholder="Contraseña (mín 6)" minLength={6} required onChange={handleChange} className="mb-2" />
          <button className="btn-primary" style={{width:'100%'}}>Registrarse</button>
        </form>
      </div>
    </div>
  );
}
