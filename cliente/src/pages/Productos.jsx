import { useEffect, useState } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';

const Productos = () => {
  const [productos, setProductos] = useState([]);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [nuevo, setNuevo] = useState({ name: '', sku: '', price: '', stock_quantity: '' });

  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    try {
      const res = await api.get('/api/inventory/products/');
      setProductos(res.data.results || res.data);
    } catch (error) {
      console.error("Error cargando productos", error);
    }
  };

  const handleChange = (e) => {
    setNuevo({ ...nuevo, [e.target.name]: e.target.value });
  };

  const crearProducto = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: nuevo.name, sku: nuevo.sku, price: nuevo.price, stock_quantity: nuevo.stock_quantity,
        category: 1, description: "DavJo Systems", cost_price: nuevo.price, min_stock_level: 1, max_stock_level: 1000
      };
      await api.post('/api/inventory/products/', payload);
      alert("¡Producto Agregado! 🚀");
      setMostrarForm(false);
      setNuevo({ name: '', sku: '', price: '', stock_quantity: '' });
      cargarProductos();
    } catch (error) {
      alert("Error al crear. Revisa el SKU.");
    }
  };

  return (
    <>
      <Navbar />
      <div className="container">
        
        <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="fw-bold">Inventario</h2>
            <button 
                className={`btn ${mostrarForm ? 'btn-outline-secondary' : 'btn-success'}`}
                onClick={() => setMostrarForm(!mostrarForm)}
            >
                {mostrarForm ? 'Cerrar' : '+ Nuevo Producto'}
            </button>
        </div>

        {mostrarForm && (
            <div className="card p-4 mb-4 shadow bg-dark text-white border-secondary">
                <h4 className="mb-3 border-bottom border-secondary pb-2">Nuevo Item</h4>
                <form onSubmit={crearProducto}>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="form-label text-secondary">Nombre</label>
                            <input type="text" name="name" className="form-control" required value={nuevo.name} onChange={handleChange} />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label className="form-label text-secondary">SKU (Único)</label>
                            <input type="text" name="sku" className="form-control" required value={nuevo.sku} onChange={handleChange} />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label className="form-label text-secondary">Precio</label>
                            <input type="number" name="price" className="form-control" required value={nuevo.price} onChange={handleChange} />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label className="form-label text-secondary">Stock</label>
                            <input type="number" name="stock_quantity" className="form-control" required value={nuevo.stock_quantity} onChange={handleChange} />
                        </div>
                    </div>
                    <button type="submit" className="btn btn-primary w-100">Guardar en Base de Datos</button>
                </form>
            </div>
        )}

        {/* TABLA OSCURA */}
        <div className="table-responsive">
            <table className="table table-dark table-striped table-hover border border-secondary align-middle">
            <thead>
                <tr>
                <th className="py-3">SKU</th>
                <th className="py-3">Nombre</th>
                <th className="py-3">Precio</th>
                <th className="py-3">Stock</th>
                </tr>
            </thead>
            <tbody>
                {productos.map((p) => (
                <tr key={p.id}>
                    <td><span className="badge bg-secondary">{p.sku || 'N/A'}</span></td>
                    <td className="fw-bold">{p.name}</td>
                    <td className="text-success fw-bold">${p.price}</td>
                    <td>{p.stock_quantity} un.</td>
                </tr>
                ))}
            </tbody>
            </table>
        </div>
      </div>
    </>
  );
};

export default Productos;