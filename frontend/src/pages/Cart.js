import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { cartAPI } from '../services/api';

export default function Cart() {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => { load(); }, []);

  const load = async () => {
    const res = await cartAPI.getCart();
    setItems(res.data);
  };

  const remove = async (productId) => {
    await cartAPI.removeFromCart(productId);
    load();
  };

  const total = items.reduce((sum, it) => sum + (it.product.price * it.quantity), 0);

  return (
    <div className="container">
      <h1>Carrito de Compras</h1>
      {items.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        <>
          <table className="table">
            <thead><tr><th>Artículo</th><th>Cantidad</th><th>Precio</th><th>Subtotal</th><th></th></tr></thead>
            <tbody>
              {items.map(it => (
                <tr key={it.id}>
                  <td>{it.product.name}</td>
                  <td>{it.quantity}</td>
                  <td>CLP$ {Number(it.product.price).toLocaleString('es-CL')}</td>
                  <td>CLP$ {(it.product.price * it.quantity).toLocaleString('es-CL')}</td>
                  <td><button className="btn-danger" onClick={() => remove(it.product.id)}>Eliminar</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          <h3 className="mt-2">Total: CLP$ {total.toLocaleString('es-CL')}</h3>
          <button className="btn-success mt-2" onClick={() => navigate('/checkout')}>Confirmar Pedido</button>
        </>
      )}
    </div>
  );
}
