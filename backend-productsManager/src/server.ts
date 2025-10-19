import express, { json } from 'express';
import cors from 'cors';
import productRoutes from './routes/products';

const app = express();
const PORT = 3001;

app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));

app.use(json());
app.use('/api/products', productRoutes);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
  console.log('API available at http://localhost:3001/api/products');
});