import {
  adminApiRequest,
  AdminApiError,
} from "../../admin/api/admin-api.client";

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

const dataMode = import.meta.env.VITE_DATA_MODE ?? "demo";

const isDemoMode = (() => {
  switch (dataMode) {
    case "demo":
      return true;

    case "api":
      return false;

    default:
      throw new Error(`Unsupported data mode: ${dataMode}`);
  }
})();
export function isDemoAdminMode(): boolean {
  return isDemoMode;
}
// Demo credentials.
// These credentials are for demonstration only.
const DEMO_ADMIN_USERNAME = "admin@gmail.com";
const DEMO_ADMIN_PASSWORD = "adminpassword0123";
const DEMO_ADMIN_DISPLAY_EMAIL = "admin@arta-engineering.local";

const DEMO_SESSION_STORAGE_KEY = "arta:demo-admin-session";

const DEMO_SESSION_DURATION = 8 * 60 * 60 * 1000;

interface DemoAdminSession {
  admin: AdminUser;
  expiresAt: string;
}

// Read the current Demo session.
function getDemoSession(): DemoAdminSession | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const storedSession = sessionStorage.getItem(DEMO_SESSION_STORAGE_KEY);

    if (!storedSession) {
      return null;
    }

    const session = JSON.parse(storedSession) as DemoAdminSession;

    const isValidSession =
      typeof session.admin?.id === "string" &&
      typeof session.admin?.email === "string" &&
      typeof session.expiresAt === "string" &&
      Number.isFinite(Date.parse(session.expiresAt));

    if (!isValidSession || Date.parse(session.expiresAt) <= Date.now()) {
      sessionStorage.removeItem(DEMO_SESSION_STORAGE_KEY);
      return null;
    }

    return session;
  } catch {
    return null;
  }
}

// Admin Login
export async function loginAdmin(input: AdminLoginInput): Promise<AdminUser> {
  if (isDemoMode) {
    const username = input.email.trim().toLowerCase();

    if (
      username !== DEMO_ADMIN_USERNAME ||
      input.password !== DEMO_ADMIN_PASSWORD
    ) {
      throw new AdminApiError(
        401,
        "INVALID_CREDENTIALS",
        "Invalid Demo credentials.",
      );
    }

    const admin: AdminUser = {
      id: "demo-admin",
      email: DEMO_ADMIN_DISPLAY_EMAIL,
    };
    const session: DemoAdminSession = {
      admin,
      expiresAt: new Date(Date.now() + DEMO_SESSION_DURATION).toISOString(),
    };

    try {
      sessionStorage.setItem(DEMO_SESSION_STORAGE_KEY, JSON.stringify(session));
    } catch {
      throw new AdminApiError(
        500,
        "DEMO_SESSION_STORAGE_FAILED",
        "Failed to save Demo session.",
      );
    }

    return admin;
  }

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
  if (isDemoMode) {
    const session = getDemoSession();

    if (!session) {
      throw new AdminApiError(
        401,
        "UNAUTHORIZED",
        "Demo authentication required.",
      );
    }

    return session.admin;
  }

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
  if (isDemoMode) {
    try {
      sessionStorage.removeItem(DEMO_SESSION_STORAGE_KEY);
    } catch {
      throw new AdminApiError(
        500,
        "DEMO_SESSION_STORAGE_FAILED",
        "Failed to clear Demo session.",
      );
    }

    return;
  }

  await adminApiRequest<AdminLogoutResponse>("/api/admin-auth/logout", {
    method: "POST",
  });
}
