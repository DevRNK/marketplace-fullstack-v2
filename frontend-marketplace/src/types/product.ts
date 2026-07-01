export interface Category {
    id: number;
    nombre: string;
}

export interface Product {
    id: number;
    nombre: string;
    precio: number;
    descripcion?: string;
    CategoryId?: number | null;
    imageUrl?: string | null;
    ImageUrl?: string | null;
    Category?: Category;
    createdAt?: string;
    updatedAt?: string;
}

export interface User {
    id: number;
    nombre: string;
    email: string;
    role: "ADMIN" | "CUSTOMER";
}

export interface AuthData {
    token: string;
    user: User;
}

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}