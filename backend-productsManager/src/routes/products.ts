import { Router, Request, Response } from 'express';
import { productService } from '../services/productService';

const router = Router();

router.get('/categories', (req: Request, res: Response) => {
  res.json(productService.findCategories());
});

// GET /api/products
router.get('/', (req: Request, res: Response) => {
  res.json(productService.findAll());
});

// GET /api/products/:id
router.get('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const product = productService.findById(id);
  if (product) {
    res.json(product);
  } else {
    res.status(404).send('Product not found');
  }
});

// POST /api/products
router.post('/', (req: Request, res: Response) => {
  const { title, price, description, category, image } = req.body;
  if (!title || !price || !category) {
    return res.status(400).send('Missing required fields: title, price, category');
  }

  const newProduct = productService.create(req.body);
  res.status(201).json(newProduct);
});

// PUT /api/products/:id
router.put('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const updatedProduct = productService.update(id, req.body);
  if (updatedProduct) {
    res.json(updatedProduct);
  } else {
    res.status(404).send('Product not found');
  }
});

// DELETE /api/products/:id
router.delete('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const wasRemoved = productService.remove(id);
  if (wasRemoved) {
    res.status(204).send(); 
  } else {
    res.status(404).send('Product not found');
  }
});

export default router;