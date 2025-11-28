import { Link } from 'react-router-dom';
import { logout } from '../services/auth';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4 shadow border-bottom border-secondary">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/productos">DavJo Systems</Link>
        <div className="d-flex">
            <Link className="btn btn-outline-light me-2" to="/productos">Productos</Link>
            <button onClick={logout} className="btn btn-danger">Salir</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;