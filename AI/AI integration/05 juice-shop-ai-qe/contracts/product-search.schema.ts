import { z } from 'zod';

export const ProductSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1),
  description: z.string(),
  price: z.number().nonnegative(),
  deluxePrice: z.number().nonnegative().optional().nullable(),
  image: z.string().min(1),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
  deletedAt: z.string().nullable().optional()
}).passthrough();

export const ProductSearchResponseSchema = z.object({
  status: z.literal('success'),
  data: z.array(ProductSchema)
}).passthrough();
