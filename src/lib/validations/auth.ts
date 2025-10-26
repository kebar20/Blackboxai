import { z } from "zod";

const emailSchema = z
  .string({
    required_error: "Email is required.",
  })
  .trim()
  .min(1, "Email is required.")
  .email("Enter a valid email.")
  .transform((value) => value.toLowerCase());

const passwordSchema = z
  .string({
    required_error: "Password is required.",
  })
  .min(6, "Password must be at least 6 characters long.");

export const signInSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

export const signUpSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Name must be at least 2 characters long.")
      .max(100, "Name must be 100 characters or less.")
      .optional()
      .or(z.literal(""))
      .transform((value) => (value ? value : undefined)),
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: passwordSchema,
  })
  .superRefine(({ password, confirmPassword }, ctx) => {
    if (password !== confirmPassword) {
      ctx.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "Passwords must match.",
      });
    }
  });

export type SignInInput = z.infer<typeof signInSchema>;
export type SignUpInput = z.infer<typeof signUpSchema>;
