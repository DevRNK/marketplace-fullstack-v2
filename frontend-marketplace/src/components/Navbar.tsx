"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { getUser, logout } from "@/lib/auth";
import { User } from "@/types/product";

export default function Navbar() {
    const pathname = usePathname();
    const [user, setUser] = useState<User | null>(null);
    const [mounted, setMounted] = useState(false);

    const loadUser = () => {
        const currentUser = getUser();
        setUser(currentUser);
    };

    useEffect(() => {
        setMounted(true);
        loadUser();

        window.addEventListener("auth-changed", loadUser);
        window.addEventListener("storage", loadUser);

        return () => {
            window.removeEventListener("auth-changed", loadUser);
            window.removeEventListener("storage", loadUser);
        };
    }, []);

    useEffect(() => {
        if (mounted) {
            loadUser();
        }
    }, [pathname, mounted]);

    return (
        <nav className="sticky top-0 z-50 border-b border-gray-200/70 bg-white/80 backdrop-blur-xl">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <Link href="/" className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gray-950 text-sm font-bold text-white">
                        M
                    </div>

                    <div>
                        <p className="text-sm font-bold tracking-tight text-gray-950">
                            Mini Marketplace
                        </p>
                        <p className="hidden text-xs text-gray-500 sm:block">
                            Backend + Frontend
                        </p>
                    </div>
                </Link>

                <div className="flex items-center gap-3">
                    <Link
                        href="/"
                        className="rounded-full px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-950"
                    >
                        Productos
                    </Link>

                    {mounted && user?.role === "ADMIN" && (
                        <Link
                            href="/admin"
                            className="rounded-full px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-950"
                        >
                            Admin
                        </Link>
                    )}

                    {mounted && !user && (
                        <>
                            <Link
                                href="/login"
                                className="rounded-full border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-950"
                            >
                                Iniciar sesión
                            </Link>

                            <Link
                                href="/register"
                                className="rounded-full bg-gray-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
                            >
                                Registro
                            </Link>
                        </>
                    )}

                    {mounted && user && (
                        <div className="flex items-center gap-3">
                            <div className="hidden text-right sm:block">
                                <p className="text-sm font-semibold text-gray-900">
                                    {user.nombre}
                                </p>
                                <p className="text-xs text-gray-500">{user.role}</p>
                            </div>

                            <button
                                onClick={logout}
                                className="rounded-full border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
                            >
                                Salir
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}