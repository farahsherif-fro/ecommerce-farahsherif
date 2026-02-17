"use server";

import axios, { AxiosError, AxiosRequestConfig } from "axios";
import {
  resetPasswordSchema,
  ResetPasswordValues,
} from "../schemas/resetPassword.schema";

export default async function resetPasswordAction(
  values: ResetPasswordValues
) {
  const validationResult = resetPasswordSchema.safeParse(values);

  const errors: Record<string, string> = {};

  if (!validationResult.success) {
    validationResult.error.issues.forEach((issue) => {
      const key = issue.path[0] as string;
      const message = issue.message;

      if (!errors[key]) {
        errors[key] = message;
      }
    });

    return {
      success: false,
      errors,
    };
  }

  try {
    const options: AxiosRequestConfig = {
      url: "https://ecommerce.routemisr.com/api/v1/auth/resetPassword",
      method: "PUT",
      data: {
        email: values.email,
        newPassword: values.newPassword,
      },
    };

    const { data } = await axios.request(options);

    if (data.token) {
      return {
        success: true,
        message: "Password reset successfully",
        token: data.token,
      };
    }

    return {
      success: false,
      message: data.message || "Reset failed",
    };
    
  } catch (error) {
    if (error instanceof AxiosError) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Reset password failed",
      };
    }

    return {
      success: false,
      message: "Unexpected error occurred",
    };
  }
}
