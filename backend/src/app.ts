import express from 'express';
import cors from 'cors';
import authRoutes from './modules/auth/routes';
import productRoutes from './modules/products/routes';
import collectionRoutes from './modules/collections/routes';
import categoryRoutes from './modules/categories/routes';
import orderRoutes from './modules/orders/routes';
import reviewRoutes from './modules/reviews/routes';
import cartRoutes from './modules/cart/routes';
import homeRoutes from './modules/home/routes';
import adminRoutes from './modules/admin/routes';
import { notFound } from './middlewares/notFound';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/collections', collectionRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/home', homeRoutes);
app.use('/api/admin', adminRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
