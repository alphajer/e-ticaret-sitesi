import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import * as service from './service';

export const getCategories = asyncHandler(async (_req: Request, res: Response) => {
  const data = await service.getCategories();
  res.json(data);
});
