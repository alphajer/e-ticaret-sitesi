import { randomUUID } from 'crypto';
import { HttpError } from '../../utils/httpError';

type CartItem = { id: string; productId: string; variantId?: string; quantity: number };
const carts = new Map<string, CartItem[]>();

export async function getCart(sessionId: string) {
  return { id: sessionId, items: carts.get(sessionId) ?? [] };
}

export async function addItem(sessionId: string, input: { productId: string; variantId?: string; quantity: number }) {
  const items = carts.get(sessionId) ?? [];
  const item: CartItem = { id: randomUUID(), ...input };
  items.push(item);
  carts.set(sessionId, items);
  return { id: sessionId, items };
}

export async function updateItem(sessionId: string, itemId: string, quantity: number) {
  const items = carts.get(sessionId) ?? [];
  const idx = items.findIndex((x) => x.id === itemId);
  if (idx === -1) throw new HttpError(404, 'Cart item not found');
  items[idx].quantity = quantity;
  carts.set(sessionId, items);
  return { id: sessionId, items };
}

export async function removeItem(sessionId: string, itemId: string) {
  const items = carts.get(sessionId) ?? [];
  const next = items.filter((x) => x.id !== itemId);
  carts.set(sessionId, next);
}
