import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link to="/products" className="navbar-brand">Store</Link>
      <div className="collapse navbar-collapse">
        <ul className="navbar-nav me-auto">
          <li className="nav-item">
            <Link className="nav-link" to="/profile">Profile</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/add">Add Product</Link>
          </li>
        </ul>
        <button
           className="btn btn-outline-light"
         onClick={() => {
          localStorage.removeItem('token');
         toast.info('You have been logged out');
          setTimeout(() => {
          window.location.href = '/login';
          }, 1000);
         }}
>
  Logout
</button>
      </div>
    </nav>
  );
}