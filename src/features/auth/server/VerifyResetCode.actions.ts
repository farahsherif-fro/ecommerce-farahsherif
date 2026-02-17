"use server";

import axios, { AxiosError, AxiosRequestConfig } from "axios";

type VerifyResetCodeValues = {
  resetCode: string;
};

export default async function verifyResetCodeAction(
  values: VerifyResetCodeValues
) {
 
  if (values.resetCode === "") {
    return {
      success: false,
      message: "Reset code is required",
      errors: {
        resetCode: "Reset code is required",
      },
    };
  }

  try {
    const options: AxiosRequestConfig = {
      url: "https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode",
      method: "POST",
      data: {
        resetCode: values.resetCode,
      },
    };

    const { data } = await axios.request(options);
    if (data.status === "Success" || data.statusMsg === "success") {
      return {
        success: true,
        message: data.message || "Code verified successfully",
      };
    }

    return {
      success: false,
      message: data.message || "Invalid reset code",
    };
    
  } catch (error) {
    if (error instanceof AxiosError) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Verification failed",
      };
    }

    return {
      success: false,
      message: "Unexpected error occurred",
    };
  }
}
