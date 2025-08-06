
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { productAPI } from '../api.js';
import { toast } from 'react-toastify';
const productSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  price: z.coerce.number().positive('Price must be a positive number'),
  description: z.string().min(5, 'Description must be at least 5 characters'),
  thumbnail: z.string().url('Please enter a valid image URL')
});

export default function AddProduct() {
  const [product, setProduct] = useState({
    title: '',
    price: '',
    description: '',
    thumbnail: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
     
      const validatedProduct = productSchema.parse(product);
      await productAPI.create(validatedProduct);
      toast.success('Product added successfully!');
      navigate('/products');
    } catch (err) {
      if (err instanceof z.ZodError) {
       toast.error(err.errors.map(e => e.message).join(', '));
      } else {
        toast.error('Failed to add product. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setProduct(prev => ({ ...prev, [field]: value }));
    if (error) setError(''); 
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Add New Product</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      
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
          className="btn btn-success"
          disabled={loading}
        >
          {loading ? 'Adding...' : 'Add Product'}
        </button>
        
        <button 
          type="button" 
          className="btn btn-secondary ms-2"
          onClick={() => navigate('/products')}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}