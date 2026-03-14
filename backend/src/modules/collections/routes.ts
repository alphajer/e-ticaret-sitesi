import { Router } from 'express';
import { getCollections, getCollectionBySlug, createCollectionAdmin } from './controller';

const router = Router();
router.get('/', getCollections);
router.get('/:slug', getCollectionBySlug);
router.post('/admin/create', createCollectionAdmin);

export default router;
