import { Router } from 'express';
import { getReviews } from './controller';

const router = Router();
router.get('/', getReviews);

export default router;
