"use server";

import axios, { AxiosError, AxiosRequestConfig } from "axios";

import { changePasswordSchema } from "../schemas/changePassword.schema";
import { getToken } from "./auth.actions";

export type ChangePasswordState = {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
};

export default async function changePasswordAction(
  prevState: ChangePasswordState,
  formData: FormData
): Promise<ChangePasswordState> {
  const values = {
    currentPassword: formData.get("currentPassword") as string,
    password: formData.get("password") as string,
    rePassword: formData.get("rePassword") as string,
  };

  // ✅ Zod validation
  const validationResult = changePasswordSchema.safeParse(values);

  if (!validationResult.success) {
    const errors: Record<string, string> = {};

    validationResult.error.issues.forEach((issue) => {
      const key = issue.path[0] as string;
      if (!errors[key]) {
        errors[key] = issue.message;
      }
    });

    return {
      success: false,
      message: "Validation errors",
      errors,
    };
  }

  // ✅ Get token
  const token = await getToken();

  if (!token) {
    return {
      success: false,
      message: "Unauthorized",
    };
  }

  try {
    const options: AxiosRequestConfig = {
      url: "https://ecommerce.routemisr.com/api/v1/users/changeMyPassword",
      method: "PUT",
      headers: { token },
      data: values,
    };

    const { data } = await axios.request(options);

    if (data.message === "success") {
      return {
        success: true,
        message: "Password updated successfully",
      };
    }

    return {
      success: false,
      message: data.message || "Something went wrong",
    };
  } catch (error) {
    if (error instanceof AxiosError) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Failed to update password",
      };
    }

    return {
      success: false,
      message: "Unexpected error occurred",
    };
  }
}
