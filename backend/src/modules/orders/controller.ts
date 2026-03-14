import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { createOrderSchema } from './validation';
import * as service from './service';

export const createOrder = asyncHandler(async (req: Request, res: Response) => {
  const payload = createOrderSchema.parse(req.body);
  const data = await service.createOrder(payload);
  res.status(201).json(data);
});
