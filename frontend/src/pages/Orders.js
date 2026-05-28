import { useEffect, useState } from 'react';
import { orderAPI } from '../services/api';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => { load(); }, []);

  const load = async () => {
    const res = await orderAPI.getOrders();
    setOrders(res.data);
  };

  const viewDetail = async (id) => {
    const res = await orderAPI.getOrder(id);
    setSelected(res.data);
  };

  return (
    <div className="container">
      <h1>Mis Órdenes</h1>
      <table className="table">
        <thead><tr><th>Orden</th><th>Fecha</th><th>Total</th><th>Estado</th><th></th></tr></thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td>{o.orderNumber}</td>
              <td>{new Date(o.createdAt).toLocaleString()}</td>
              <td>CLP$ {Number(o.total).toLocaleString('es-CL')}</td>
              <td>{o.status}</td>
              <td><button className="btn-primary" onClick={() => viewDetail(o.id)}>Ver</button></td>
            </tr>
          ))}
        </tbody>
      </table>

      {selected && (
        <div className="card mt-2" style={{maxWidth:600}}>
          <h3>Detalle de Orden {selected.orderNumber}</h3>
          <p><strong>Dirección:</strong> {selected.shippingAddress}</p>
          <p><strong>Estado:</strong> {selected.status}</p>
          <table className="table">
            <thead><tr><th>Producto</th><th>Cantidad</th><th>Precio Unit.</th></tr></thead>
            <tbody>
              {selected.items.map(it => (
                <tr key={it.id}>
                  <td>{it.product.name}</td>
                  <td>{it.quantity}</td>
                  <td>CLP$ {Number(it.unitPrice).toLocaleString('es-CL')}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="btn-secondary mt-2" onClick={() => setSelected(null)}>Cerrar</button>
        </div>
      )}
    </div>
  );
}
