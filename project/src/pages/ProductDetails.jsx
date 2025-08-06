
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { productAPI } from '../api.js';
import { toast } from 'react-toastify';
export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const response = await productAPI.getById(id);
        setProduct(response.data);
      } catch (err) {
        console.error('Error loading product:', err);
        setError('Product not found');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadProduct();
    }
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    setDeleteLoading(true);
   try {
    await productAPI.delete(id);
    toast.success('Product deleted successfully!');
    setTimeout(() => navigate('/products'), 1500);
  } catch (err) {
    console.error('Error deleting product:', err);
    toast.error('Failed to delete product. Please try again.');
  } finally {
    setDeleteLoading(false);
  }
};


  if (loading) {
    return (
      <div className="container mt-4">
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">{error || 'Product not found'}</div>
        <Link to="/products" className="btn btn-primary">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/products">Products</Link>
          </li>
          <li className="breadcrumb-item active">{product.title}</li>
        </ol>
      </nav>

      <div className="row">
        <div className="col-md-6">
          <img 
            src={product.thumbnail} 
            alt={product.title} 
            className="img-fluid rounded shadow"
            style={{ maxHeight: '400px', width: '100%', objectFit: 'cover' }}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x400?text=No+Image';
            }}
          />
        </div>
        
        <div className="col-md-6">
          <h2 className="mb-3">{product.title}</h2>
          <p className="lead mb-4">{product.description}</p>
          <h3 className="text-success mb-4">${product.price}</h3>
          
          <div className="d-flex gap-2 flex-wrap">
            <Link 
              to={`/edit/${product.id}`} 
              className="btn btn-warning"
            >
              <i className="fas fa-edit"></i> Edit Product
            </Link>
            
            <button 
              className="btn btn-danger" 
              onClick={handleDelete}
              disabled={deleteLoading}
            >
              {deleteLoading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Deleting...
                </>
              ) : (
                <>
                  <i className="fas fa-trash"></i> Delete Product
                </>
              )}
            </button>
            
            <Link 
              to="/products" 
              className="btn btn-secondary"
            >
              <i className="fas fa-arrow-left"></i> Back to Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}