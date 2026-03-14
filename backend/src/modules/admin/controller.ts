import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { createDiscountSchema } from './validation';
import * as collectionsService from '../collections/service';
import * as productsService from '../products/service';
import * as service from './service';

export const createAdminCollection = asyncHandler(async (req: Request, res: Response) => {
  const data = await collectionsService.createCollection(req.body);
  res.status(201).json(data);
});

export const createAdminProduct = asyncHandler(async (req: Request, res: Response) => {
  const data = await productsService.createProduct(req.body);
  res.status(201).json(data);
});

export const createAdminDiscount = asyncHandler(async (req: Request, res: Response) => {
  const payload = createDiscountSchema.parse(req.body);
  const data = await service.createDiscount(payload);
  res.status(201).json(data);
});
