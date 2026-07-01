"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ApiResponse, User } from "@/types/product";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

export default function RegisterPage() {
    const router = useRouter();

    const [formData, setFormData] = useState({
        nombre: "",
        email: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        setLoading(true);

        try {
            const res = await fetch(`${API_URL}/auth/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data: ApiResponse<User> = await res.json();

            if (!data.success) {
                setError(data.message || "No se pudo registrar el usuario");
                return;
            }

            setSuccess("Usuario registrado correctamente. Ahora inicia sesión.");

            setTimeout(() => {
                router.push("/login");
            }, 1200);
        } catch {
            setError("No se pudo conectar con el servidor");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-7xl items-center justify-center px-4 py-12">
            <section className="w-full max-w-lg rounded-[2rem] border border-gray-200 bg-white p-6 shadow-xl shadow-gray-200/70 sm:p-8">
                <div className="mb-6">
                    <p className="text-sm font-semibold text-gray-500">Mini Marketplace</p>
                    <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-950">
                        Crear cuenta
                    </h1>
                    <p className="mt-2 text-sm text-gray-500">
                        El registro crea automáticamente un usuario con rol CUSTOMER.
                    </p>
                </div>

                {error && (
                    <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="mb-5 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                        {success}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="text-sm font-medium text-gray-700">Nombre</label>
                        <input
                            type="text"
                            required
                            value={formData.nombre}
                            onChange={(e) =>
                                setFormData({ ...formData, nombre: e.target.value })
                            }
                            className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none transition focus:border-gray-950 focus:bg-white"
                            placeholder="Ronaldo Meza"
                        />
                    </div>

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
                            placeholder="usuario@correo.com"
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
                            placeholder="Mínimo 6 caracteres"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-2xl bg-gray-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                        {loading ? "Registrando..." : "Registrarme"}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-500">
                    ¿Ya tienes cuenta?{" "}
                    <Link href="/login" className="font-semibold text-gray-950">
                        Iniciar sesión
                    </Link>
                </p>
            </section>
        </div>
    );
}