import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import * as service from './service';
import { createCollectionSchema } from './validation';

export const getCollections = asyncHandler(async (_req: Request, res: Response) => {
  const data = await service.getCollections();
  res.json(data);
});

export const getCollectionBySlug = asyncHandler(async (req: Request, res: Response) => {
  const data = await service.getCollectionBySlug(req.params.slug);
  res.json(data);
});

export const createCollectionAdmin = asyncHandler(async (req: Request, res: Response) => {
  const payload = createCollectionSchema.parse(req.body);
  const data = await service.createCollection(payload);
  res.status(201).json(data);
});
