import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { z } from 'zod';
import { toast } from 'react-toastify';

const schema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
});

export default function Login() {
  const [data, setData] = useState({ username: '', password: '' });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); 

    const result = schema.safeParse(data);
    if (!result.success) {
      const fieldErrors = {};
      result.error.errors.forEach((err) => {
        fieldErrors[err.path[0]] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    try {
      const res = await axios.post('https://dummyjson.com/auth/login', {
        username: data.username,
        password: data.password,
      });

      localStorage.setItem('token', res.data.token); 
       toast.success('Logged in successfully');
      navigate('/products');
    } catch (err) {
      console.error(err); 
      setErrors({ login: 'Invalid credentials' });
    }
  };

  return (
    <div className="container mt-5">
      <h2>Login</h2>
      {errors.login && <p className="text-danger">{errors.login}</p>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Username</label>
          <input type="text" className="form-control" name="username" value={data.username} onChange={handleChange} />
          {errors.username && <small className="text-danger">{errors.username}</small>}
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input type="password" className="form-control" name="password" value={data.password} onChange={handleChange} />
          {errors.password && <small className="text-danger">{errors.password}</small>}
        </div>
        <button className="btn btn-primary">Login</button>
      </form>
    </div>
  );
}
