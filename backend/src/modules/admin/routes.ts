import { Router } from 'express';
import { createAdminCollection, createAdminProduct, createAdminDiscount } from './controller';

const router = Router();

router.post('/collections', createAdminCollection);
router.post('/products', createAdminProduct);
router.post('/discounts', createAdminDiscount);

export default router;
