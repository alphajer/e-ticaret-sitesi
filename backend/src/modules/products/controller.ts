import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import * as service from './service';
import { createProductSchema } from './validation';

export const getProducts = asyncHandler(async (req: Request, res: Response) => {
  const data = await service.getProducts(req.query);
  res.json(data);
});

export const getProductBySlug = asyncHandler(async (req: Request, res: Response) => {
  const data = await service.getProductBySlug(req.params.slug);
  res.json(data);
});

export const createProductAdmin = asyncHandler(async (req: Request, res: Response) => {
  const payload = createProductSchema.parse(req.body);
  const data = await service.createProduct(payload);
  res.status(201).json(data);
});
