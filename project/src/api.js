
import axios from 'axios';

const DUMMY_JSON_API = 'https://dummyjson.com/products';
const JSON_SERVER_API = 'http://localhost:3000/products'; 


export const syncDummyToLocal = async () => {
  try {
    const localRes = await axios.get(JSON_SERVER_API);
    if (localRes.data.length === 0) {
      const dummyRes = await axios.get(DUMMY_JSON_API);
      const dummyProducts = dummyRes.data.products;
      
  
      for (const product of dummyProducts) {
        await axios.post(JSON_SERVER_API, product);
      }
      console.log('Data synced from DummyJSON to local json-server');
    }
  } catch (error) {
    console.error('Error syncing data:', error);
  }
};


export const productAPI = {
  getAll: () => axios.get(JSON_SERVER_API),
  getById: (id) => axios.get(`${JSON_SERVER_API}/${id}`),
  create: (product) => axios.post(JSON_SERVER_API, product),
  update: (id, product) => axios.put(`${JSON_SERVER_API}/${id}`, product),
  delete: (id) => axios.delete(`${JSON_SERVER_API}/${id}`)
};