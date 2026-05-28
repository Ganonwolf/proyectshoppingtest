import { useEffect, useState } from 'react';
import { userAPI } from '../services/api';

export default function Profile() {
  const [form, setForm] = useState({ firstName: '', lastName: '', shippingAddress: '', email: '', birthDate: '' });
  const [msg, setMsg] = useState('');
  const [newPass, setNewPass] = useState('');

  useEffect(() => {
    userAPI.getProfile().then(r => {
      const d = r.data;
      setForm({ ...d, birthDate: d.birthDate ? d.birthDate.substring(0,10) : '' });
    });
  }, []);

  const update = async (e) => {
    e.preventDefault();
    await userAPI.updateProfile(form);
    setMsg('Perfil actualizado');
    setTimeout(() => setMsg(''), 3000);
  };

  const resetPass = async () => {
    if (!newPass || newPass.length < 6) { alert('Mínimo 6 caracteres'); return; }
    await userAPI.resetPassword(newPass);
    setMsg('Contraseña actualizada');
    setNewPass('');
  };

  return (
    <div className="container">
      <div className="card" style={{maxWidth:500, margin:'30px auto'}}>
        <h2>Mi Perfil</h2>
        {msg && <p style={{color:'#16a34a'}}>{msg}</p>}
        <form onSubmit={update}>
          <input name="firstName" value={form.firstName} onChange={(e) => setForm({...form, firstName:e.target.value})} placeholder="Nombres" className="mb-2" />
          <input name="lastName" value={form.lastName} onChange={(e) => setForm({...form, lastName:e.target.value})} placeholder="Apellidos" className="mb-2" />
          <input name="shippingAddress" value={form.shippingAddress} onChange={(e) => setForm({...form, shippingAddress:e.target.value})} placeholder="Dirección" className="mb-2" />
          <input value={form.email} disabled className="mb-2" />
          <input value={form.birthDate} disabled className="mb-2" />
          <button className="btn-primary" style={{width:'100%'}}>Guardar cambios</button>
        </form>

        <hr style={{margin:'20px 0'}} />
        <h3>Recuperar Contraseña</h3>
        <input type="password" placeholder="Nueva contraseña" value={newPass} onChange={(e) => setNewPass(e.target.value)} className="mb-2" />
        <button className="btn-secondary" style={{width:'100%'}} onClick={resetPass}>Actualizar contraseña</button>
      </div>
    </div>
  );
}
