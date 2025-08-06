
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { z } from 'zod';
import { productAPI } from '../api.js';
import { toast } from 'react-toastify';

const productSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  price: z.coerce.number().positive('Price must be a positive number'),
  description: z.string().min(5, 'Description must be at least 5 characters'),
  thumbnail: z.string().url('Please enter a valid image URL')
});

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({
    title: '',
    price: '',
    description: '',
    thumbnail: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const response = await productAPI.getById(id);
        const productData = response.data;
        
        setProduct({
          title: productData.title || '',
          price: productData.price || '',
          description: productData.description || '',
          thumbnail: productData.thumbnail || ''
        });
      } catch (err) {
        console.error('Error loading product:', err);
        setError('Failed to load product');
      } finally {
        setInitialLoading(false);
      }
    };

    if (id) {
      loadProduct();
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {

      const validatedProduct = productSchema.parse({
        ...product,
        price: Number(product.price)
      });

      await productAPI.update(id, validatedProduct);
      toast.success('Product updated successfully!');
      setTimeout(() => navigate('/products'), 1500);
    } catch (err) {
      console.error('Update error:', err);
      if (err instanceof z.ZodError) {
        toast.error(err.errors.map(e => e.message).join(', '));
      } else {
        toast.error('Failed to update product. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setProduct(prev => ({ ...prev, [field]: value }));
    if (error) setError(''); 
  };

  if (initialLoading) {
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

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Edit Product</h2>
      
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}
      
      <form onSubmit={handleSubmit} className="w-50">
        <div className="mb-3">
          <input
            type="text"
            placeholder="Product Title"
            className="form-control"
            value={product.title}
            onChange={e => handleInputChange('title', e.target.value)}
            required
          />
        </div>
        
        <div className="mb-3">
          <input
            type="number"
            placeholder="Price"
            className="form-control"
            value={product.price}
            onChange={e => handleInputChange('price', e.target.value)}
            step="0.01"
            min="0"
            required
          />
        </div>
        
        <div className="mb-3">
          <input
            type="url"
            placeholder="Image URL"
            className="form-control"
            value={product.thumbnail}
            onChange={e => handleInputChange('thumbnail', e.target.value)}
            required
          />
        </div>
        
        <div className="mb-3">
          <textarea
            className="form-control"
            placeholder="Product Description"
            rows="4"
            value={product.description}
            onChange={e => handleInputChange('description', e.target.value)}
            required
          ></textarea>
        </div>
        
        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? 'Updating...' : 'Update Product'}
        </button>
        
        <button 
          type="button" 
          className="btn btn-secondary ms-2"
          onClick={() => navigate(`/products/${id}`)}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}