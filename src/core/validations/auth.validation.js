import z from 'zod';

export const loginSchema = z.object({
  email: z.email({ error: 'Email is invalid' }),
  password: z.string().min(6),
});
export const registerSchema = {
  body: z.object({
    name: z.string({ error: 'Name is required' }),
    email: z.email({ error: 'invalid email' }),
    password: z.string().min(6),
  }),
};
