import { z } from "zod";

export const itemInputSchema = z.object({
  title: z
    .string({ required_error: "Title is required." })
    .trim()
    .min(2, "Title must be at least 2 characters long.")
    .max(120, "Title must be 120 characters or less."),
  description: z
    .string({ required_error: "Description is required." })
    .trim()
    .max(500, "Description must be 500 characters or less.")
    .optional()
    .or(z.literal(""))
    .transform((value) => (value ? value : undefined)),
});

export const itemUpdateSchema = itemInputSchema.extend({
  id: z
    .string({ required_error: "Item id is required." })
    .min(1, "Item id is required."),
});

export type ItemInput = z.infer<typeof itemInputSchema>;
export type ItemUpdateInput = z.infer<typeof itemUpdateSchema>;
