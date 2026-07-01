"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ApiResponse, AuthData } from "@/types/product";
import { saveAuth } from "@/lib/auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

export default function LoginPage() {
    const router = useRouter();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const res = await fetch(`${API_URL}/auth/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data: ApiResponse<AuthData> = await res.json();

            if (!data.success) {
                setError(data.message || "No se pudo iniciar sesión");
                return;
            }

            saveAuth(data.data);

            if (data.data.user.role === "ADMIN") {
            router.replace("/admin");
            } else {
            router.replace("/");
            }

            router.refresh();
        } catch {
            setError("No se pudo conectar con el servidor");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:px-8">
            <section>
                <div className="inline-flex rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-600 shadow-sm">
                    Marketplace seguro · Autenticación
                </div>

                <h1 className="mt-6 max-w-xl text-4xl font-bold tracking-tight text-gray-950 sm:text-5xl">
                    Accede al marketplace con una experiencia limpia y segura.
                </h1>

                <p className="mt-5 max-w-xl text-base leading-7 text-gray-600">
                    Inicia sesión como administrador para gestionar productos o como cliente
                    para navegar el catálogo.
                </p>

                <div className="mt-8 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm">
                        <p className="text-sm font-bold text-gray-900">ADMIN</p>
                        <p className="mt-2 text-sm text-gray-500">admin@marketplace.com</p>
                        <p className="text-sm text-gray-500">Admin123</p>
                    </div>

                    <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm">
                        <p className="text-sm font-bold text-gray-900">CUSTOMER</p>
                        <p className="mt-2 text-sm text-gray-500">customer@marketplace.com</p>
                        <p className="text-sm text-gray-500">Customer123</p>
                    </div>
                </div>
            </section>

            <section className="rounded-[2rem] border border-gray-200 bg-white p-6 shadow-xl shadow-gray-200/70 sm:p-8">
                <h2 className="text-2xl font-bold text-gray-950">Iniciar sesión</h2>
                <p className="mt-2 text-sm text-gray-500">
                    Ingresa tus credenciales para continuar.
                </p>

                {error && (
                    <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    <div>
                        <label className="text-sm font-medium text-gray-700">Correo</label>
                        <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) =>
                                setFormData({ ...formData, email: e.target.value })
                            }
                            className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none transition focus:border-gray-950 focus:bg-white"
                            placeholder="admin@marketplace.com"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-700">Contraseña</label>
                        <input
                            type="password"
                            required
                            value={formData.password}
                            onChange={(e) =>
                                setFormData({ ...formData, password: e.target.value })
                            }
                            className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none transition focus:border-gray-950 focus:bg-white"
                            placeholder="********"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-2xl bg-gray-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                        {loading ? "Validando..." : "Ingresar"}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-500">
                    ¿No tienes cuenta?{" "}
                    <Link href="/register" className="font-semibold text-gray-950">
                        Crear cuenta
                    </Link>
                </p>
            </section>
        </div>
    );
}
