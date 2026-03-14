import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import * as service from './service';
import { addCartItemSchema, updateCartItemSchema } from './validation';

export const getCart = asyncHandler(async (req: Request, res: Response) => {
  const sessionId = String(req.headers['x-cart-id'] ?? 'guest');
  const cart = await service.getCart(sessionId);
  res.json(cart);
});

export const addItem = asyncHandler(async (req: Request, res: Response) => {
  const sessionId = String(req.headers['x-cart-id'] ?? 'guest');
  const payload = addCartItemSchema.parse(req.body);
  const data = await service.addItem(sessionId, payload);
  res.status(201).json(data);
});

export const updateItem = asyncHandler(async (req: Request, res: Response) => {
  const sessionId = String(req.headers['x-cart-id'] ?? 'guest');
  const payload = updateCartItemSchema.parse(req.body);
  const data = await service.updateItem(sessionId, req.params.id, payload.quantity);
  res.json(data);
});

export const removeItem = asyncHandler(async (req: Request, res: Response) => {
  const sessionId = String(req.headers['x-cart-id'] ?? 'guest');
  await service.removeItem(sessionId, req.params.id);
  res.status(204).send();
});
