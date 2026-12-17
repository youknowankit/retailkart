import apiClient from "../../../lib/apiClient";

export const registerUser = async (userData) => {
  const response = await apiClient.post("/auth/register", userData);
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await apiClient.post("/auth/login", credentials);
  return response.data;
};

export const logoutUser = async () => {
  const response = await apiClient.post("/auth/logout");
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await apiClient.get("/auth/me");
  return response.data;
};

export const refreshSession = async () => {
  const response = await apiClient.post("/auth/refresh");
  return response.data;
};

export const verifyEmail = async (token) => {
  const response = await apiClient.post("/auth/verify-email", {
    token,
  });
  return response.data;
};

export const resendVerificationEmail = async (email) => {
  const response = await apiClient.post("/auth/resend-verification", {
    email,
  });
  return response.data;
};

export const forgotPassword = async (email) => {
  const response = await apiClient.post("/auth/forgot-password", {
    email,
  });
  return response.data;
};

export const resetPassword = async (token, newPassword) => {
  const response = await apiClient.post("/auth/reset-password", {
    token,
    newPassword,
  });

  return response.data;
};

export const changePassword = async (passwordData) => {
  const response = await apiClient.patch("/auth/change-password", passwordData);
  return response.data;
};
