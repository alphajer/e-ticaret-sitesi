import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../../config/prisma';
import { env } from '../../config/env';
import { HttpError } from '../../utils/httpError';

type RegisterInput = { fullName: string; email: string; password?: string; phone?: string };
type LoginInput = { email: string; password?: string };

export async function register(input: RegisterInput) {
  const exists = await prisma.customer.findUnique({ where: { email: input.email } });
  if (exists) throw new HttpError(409, 'Email already registered');

  if (input.password) {
    await bcrypt.hash(input.password, 10);
  }

  const user = await prisma.customer.create({
    data: {
      fullName: input.fullName,
      email: input.email,
      phone: input.phone,
    },
    select: { id: true, fullName: true, email: true },
  });

  return { user };
}

export async function login(input: LoginInput) {
  const user = await prisma.customer.findUnique({ where: { email: input.email } });
  if (!user) throw new HttpError(401, 'Invalid credentials');

  const token = jwt.sign({ sub: user.id, email: user.email }, env.JWT_SECRET, { expiresIn: '7d' });

  return {
    token,
    user: { id: user.id, fullName: user.fullName, email: user.email },
  };
}
