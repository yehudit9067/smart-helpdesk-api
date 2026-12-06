import { z } from 'zod';

const priorityEnum = z.enum(['low', 'medium', 'high']);
const statusEnum = z.enum(['open', 'in_progress', 'resolved']);

export const createTicketSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  categoryId: z.number().int().positive(),
  priority: priorityEnum.default('medium'),
});

export const updateTicketSchema = z
  .object({
    title: z.string().min(3),
    description: z.string().min(10),
    categoryId: z.number().int().positive(),
    priority: priorityEnum,
    status: statusEnum,
  })
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided',
  });
