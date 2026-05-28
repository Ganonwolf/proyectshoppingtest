import { useEffect, useState } from 'react';
import { productAPI, cartAPI } from '../services/api';

export default function Catalog() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => { loadProducts(); }, []);

  const loadProducts = async () => {
    const res = await productAPI.getAll();
    setProducts(res.data);
  };

  const search = async (e) => {
    e.preventDefault();
    if (!query) { loadProducts(); return; }
    const res = await productAPI.search(query);
    setProducts(res.data);
  };

  const addToCart = async (productId) => {
    try {
      await cartAPI.addToCart({ productId, quantity: 1 });
      setMsg('Agregado al carrito');
      setTimeout(() => setMsg(''), 2000);
    } catch (err) {
      setMsg('Debes iniciar sesión para agregar al carrito');
    }
  };

  return (
    <div className="container">
      <h1>Catálogo de Artículos Deportivos</h1>
      <form onSubmit={search} className="flex wrap mb-2">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar artículo..." style={{flex:1, minWidth:200}} />
        <button className="btn-primary" type="submit">Buscar</button>
        <button className="btn-secondary" type="button" onClick={() => { setQuery(''); loadProducts(); }}>Limpiar</button>
      </form>
      {msg && <p style={{color:'#16a34a'}}>{msg}</p>}
      <div className="grid">
        {products.map(p => (
          <div className="card" key={p.id}>
            <img src={p.imageUrl || 'https://via.placeholder.com/150'} alt={p.name} style={{width:'100%', height:140, objectFit:'cover', borderRadius:6}} />
            <h3 style={{margin:'10px 0'}}>{p.name}</h3>
            <p style={{fontSize:13, color:'#666'}}>{p.description}</p>
            <p style={{fontWeight:700, margin:'8px 0'}}>CLP$ {Number(p.price).toLocaleString('es-CL')}</p>
            <p style={{fontSize:12}}>Disponible: {p.stock}</p>
            <button className="btn-primary mt-2" style={{width:'100%'}} onClick={() => addToCart(p.id)}>Agregar al carrito</button>
          </div>
        ))}
      </div>
    </div>
  );
}
