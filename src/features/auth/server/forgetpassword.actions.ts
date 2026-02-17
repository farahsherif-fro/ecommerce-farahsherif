"use server";

import axios, { AxiosError, AxiosRequestConfig } from "axios";
import {
  forgotPasswordFormValues,
  forgotPasswordSchema,
} from "../schemas/forgotPassword.schema";

export default async function forgotPasswordAction(
  values: forgotPasswordFormValues,
) {
  const validationResult = forgotPasswordSchema.safeParse(values);

  if (!validationResult.success) {
    const errors: Record<string, string> = {};

    validationResult.error.issues.forEach((issue) => {
      const key = issue.path[0] as string;
      const message = issue.message;

      if (!errors[key]) {
        errors[key] = message;
      }
    });

    return {
      success: false,
      message: "validation errors",
      errors,
    };
  }

  try {
    const options: AxiosRequestConfig = {
      url: "https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords",
      method: "POST",
      data: {
        email: values.email,
      },
    };

    const { data } = await axios.request(options);

    if (data.statusMsg === "success") {
      return {
        success: true,
        message: data.message,
      };
    }

    return {
      success: false,
      message: data.message || "There is no user registered with this email",
    };
  } catch (error) {
    if (error instanceof AxiosError) {
      return {
        success: false,
        message: error.response?.data?.message || "Failed to send reset email",
      };
    }

    return {
      success: false,
      message: "Unexpected error occurred",
    };
  }
}
