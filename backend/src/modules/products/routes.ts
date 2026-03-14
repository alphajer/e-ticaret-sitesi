import { Router } from 'express';
import { getProducts, getProductBySlug, createProductAdmin } from './controller';

const router = Router();
router.get('/', getProducts);
router.get('/:slug', getProductBySlug);
router.post('/admin/create', createProductAdmin);

export default router;
