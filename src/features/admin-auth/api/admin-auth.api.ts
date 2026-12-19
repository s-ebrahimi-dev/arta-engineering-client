import { adminApiRequest } from "../../admin/api/admin-api.client";

export interface AdminUser {
  id: string;
  email: string;
}

interface AdminLoginResponse {
  data: {
    admin: AdminUser;
    expiresAt: string;
  };
}

interface AdminMeResponse {
  data: {
    admin: AdminUser;
  };
}

interface AdminLogoutResponse {
  data: {
    success: boolean;
  };
}

export interface AdminLoginInput {
  email: string;
  password: string;
}

// Admin Login
export async function loginAdmin(input: AdminLoginInput): Promise<AdminUser> {
  const response = await adminApiRequest<AdminLoginResponse>(
    "/api/admin-auth/login",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(input),
    },
  );

  return response.data.admin;
}

// Get Current Admin
export async function getCurrentAdmin(): Promise<AdminUser> {
  const response = await adminApiRequest<AdminMeResponse>(
    "/api/admin-auth/me",
    {
      method: "GET",
    },
  );

  return response.data.admin;
}

// Admin Logout
export async function logoutAdmin(): Promise<void> {
  await adminApiRequest<AdminLogoutResponse>("/api/admin-auth/logout", {
    method: "POST",
  });
}
