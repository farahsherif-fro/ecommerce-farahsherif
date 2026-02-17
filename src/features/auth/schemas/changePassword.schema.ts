import { z } from "zod";

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),

    password: z
      .string()
      .nonempty("password is required")
      .min(8, "password must be at least 8 characters long")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(
        /[!@#$%^&*(),.?":{}|<>]/,
        "Password must contain at least one special character",
      ),

    rePassword: z.string().nonempty("confirm password is required"),
  })
  .refine((data) => data.password === data.rePassword, {
    path: ["rePassword"],
    error: "passwords don't match",
  });

export type ChangePasswordValues = z.infer<typeof changePasswordSchema>;
