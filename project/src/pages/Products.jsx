
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productAPI, syncDummyToLocal } from '../api.js';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const loadProducts = async () => {
      try {
        await syncDummyToLocal();
        const response = await productAPI.getAll();
        setProducts(response.data);
      } catch (err) {
        console.error('Error loading products:', err);
        setError('Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  ); 

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading products...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>All Products ({filteredProducts.length})</h2>
        <Link to="/add" className="btn btn-success">
          <i className="fas fa-plus"></i> Add New Product
        </Link>
      </div>
      <div className="mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Search products by title..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center mt-5">
          <p className="text-muted">No products found.</p>
          <Link to="/add" className="btn btn-primary">Add Your First Product</Link>
        </div>
      ) : (
        <div className="row">
          {filteredProducts.map(product => (
            <div className="col-md-4 col-lg-3 mb-4" key={product.id}>
              <div className="card h-100 shadow-sm">
                <img 
                  src={product.thumbnail} 
                  className="card-img-top" 
                  alt={product.title}
                  style={{ height: '200px', objectFit: 'cover' }}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/200x200?text=No+Image';
                  }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{product.title}</h5>
                  <p className="card-text text-truncate">{product.description}</p>
                  <p className="text-success fw-bold">${product.price}</p>
                  <div className="mt-auto">
                    <Link 
                      className="btn btn-outline-primary btn-sm" 
                      to={`/products/${product.id}`} 
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


