import { AuthData, User } from "@/types/product";

const TOKEN_KEY = "marketplace_token";
const USER_KEY = "marketplace_user";

export function saveAuth(authData: AuthData) {
    localStorage.setItem(TOKEN_KEY, authData.token);
    localStorage.setItem(USER_KEY, JSON.stringify(authData.user));

    document.cookie = `token=${authData.token}; path=/; max-age=28800; SameSite=Lax`;
    document.cookie = `role=${authData.user.role}; path=/; max-age=28800; SameSite=Lax`;

    window.dispatchEvent(new Event("auth-changed"));
}

export function getToken() {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(TOKEN_KEY);
}

export function getUser(): User | null {
    if (typeof window === "undefined") return null;

    const user = localStorage.getItem(USER_KEY);

    if (!user) return null;

    try {
        return JSON.parse(user) as User;
    } catch {
        return null;
    }
}

export function logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);

    document.cookie = "token=; path=/; max-age=0";
    document.cookie = "role=; path=/; max-age=0";

    window.dispatchEvent(new Event("auth-changed"));
    window.location.href = "/login";
}