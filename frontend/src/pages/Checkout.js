import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { cartAPI, orderAPI, userAPI } from '../services/api';

export default function Checkout() {
  const [items, setItems] = useState([]);
  const [address, setAddress] = useState('');
  const [order, setOrder] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadCart();
    userAPI.getProfile().then(r => setAddress(r.data.shippingAddress));
  }, []);

  const loadCart = async () => {
    const res = await cartAPI.getCart();
    setItems(res.data);
  };

  const confirm = async () => {
    if (!address.trim()) { alert('Ingresa una dirección'); return; }
    const payload = {
      shippingAddress: address,
      items: items.map(it => ({ productId: it.product.id, quantity: it.quantity }))
    };
    const res = await orderAPI.createOrder(payload);
    setOrder(res.data);
  };

  const total = items.reduce((sum, it) => sum + (it.product.price * it.quantity), 0);

  if (order) {
    return (
      <div className="container">
        <div className="card" style={{maxWidth:500, margin:'40px auto', textAlign:'center'}}>
          <h2 style={{color:'#16a34a'}}>Pedido Confirmado</h2>
          <p><strong>Número de orden:</strong> {order.orderNumber}</p>
          <p><strong>Total:</strong> CLP$ {Number(order.total).toLocaleString('es-CL')}</p>
          <p><strong>Estado:</strong> {order.status}</p>
          <button className="btn-primary mt-2" onClick={() => navigate('/orders')}>Ver mis órdenes</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Confirmar Pedido</h1>
      <div className="card" style={{maxWidth:600}}>
        <h3>Resumen</h3>
        <ul>
          {items.map(it => (
            <li key={it.id}>{it.product.name} x{it.quantity} = CLP$ {(it.product.price * it.quantity).toLocaleString('es-CL')}</li>
          ))}
        </ul>
        <p><strong>Total:</strong> CLP$ {total.toLocaleString('es-CL')}</p>
        <label className="mt-2">Dirección de envío</label>
        <input value={address} onChange={(e) => setAddress(e.target.value)} className="mb-2" />
        <div className="flex">
          <button className="btn-success" onClick={confirm}>Confirmar</button>
          <button className="btn-secondary" onClick={() => navigate('/cart')}>Volver al carrito</button>
        </div>
      </div>
    </div>
  );
}
