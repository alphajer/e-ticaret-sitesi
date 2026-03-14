import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { reviewsQuerySchema } from './validation';
import * as service from './service';

export const getReviews = asyncHandler(async (req: Request, res: Response) => {
  const query = reviewsQuerySchema.parse(req.query);
  const data = await service.getReviews(query.productId);
  res.json(data);
});
