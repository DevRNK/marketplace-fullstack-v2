"use client";

import { FormEvent, useEffect, useState } from "react";
import { ApiResponse, Category, Product } from "@/types/product";
import { getToken } from "@/lib/auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

export default function AdminPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [message, setMessage] = useState("");

    const [formData, setFormData] = useState({
        nombre: "",
        precio: "",
        descripcion: "",
        CategoryId: "",
        imageUrl: "",
    });

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await fetch(`${API_URL}/products`);
            const data: ApiResponse<Product[]> = await res.json();

            if (data.success) {
                setProducts(data.data);
            }
        } catch (error) {
            console.error("Error:", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchCategories = async () => {
        try {
            const res = await fetch(`${API_URL}/categories`);
            const data: ApiResponse<Category[]> = await res.json();

            if (data.success) {
                setCategories(data.data);
            }
        } catch (error) {
            console.error("Error:", error);
        }
    };

    const resetForm = () => {
        setFormData({
            nombre: "",
            precio: "",
            descripcion: "",
            CategoryId: "",
            imageUrl: "",
        });

        setEditingId(null);
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setMessage("");

        const token = getToken();

        if (!token) {
            setMessage("No existe token de autenticación. Inicia sesión nuevamente.");
            return;
        }

        const url = editingId
            ? `${API_URL}/products/${editingId}`
            : `${API_URL}/products`;

        const method = editingId ? "PUT" : "POST";

        try {
            const res = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    nombre: formData.nombre,
                    precio: parseFloat(formData.precio),
                    descripcion: formData.descripcion || undefined,
                    CategoryId: formData.CategoryId ? Number(formData.CategoryId) : null,
                    imageUrl: formData.imageUrl || null,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                setMessage(data.message || "No se pudo guardar el producto.");
                return;
            }

            setMessage(
                editingId
                    ? "Producto actualizado correctamente."
                    : "Producto creado correctamente."
            );

            resetForm();
            fetchProducts();
        } catch (error) {
            console.error("Error:", error);
            setMessage("Error al conectar con el servidor.");
        }
    };

    const handleEdit = (product: Product) => {
        setFormData({
            nombre: product.nombre,
            precio: String(product.precio),
            descripcion: product.descripcion || "",
            CategoryId: product.CategoryId ? String(product.CategoryId) : "",
            imageUrl: product.imageUrl || product.ImageUrl || "",
        });

        setEditingId(product.id);
        setMessage("");
    };

    const handleDelete = async (id: number) => {
        const confirmDelete = confirm("¿Está seguro de eliminar este producto?");

        if (!confirmDelete) return;

        const token = getToken();

        if (!token) {
            setMessage("No existe token de autenticación. Inicia sesión nuevamente.");
            return;
        }

        try {
            const res = await fetch(`${API_URL}/products/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const data = await res.json();

            if (!res.ok) {
                setMessage(data.message || "No se pudo eliminar el producto.");
                return;
            }

            setMessage("Producto eliminado correctamente.");
            fetchProducts();
        } catch (error) {
            console.error("Error:", error);
            setMessage("Error al conectar con el servidor.");
        }
    };

    if (loading) {
        return (
            <div className="mx-auto max-w-7xl px-4 py-12">
                <div className="rounded-[2rem] border border-gray-200 bg-white p-10 text-center text-gray-500 shadow-sm">
                    Cargando productos...
                </div>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <section className="mb-8 rounded-[2rem] border border-gray-200 bg-white p-8 shadow-sm">
                <p className="text-sm font-semibold text-gray-500">Panel ADMIN</p>
                <h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-950">
                    Administración de Productos
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600">
                    Desde este panel se puede crear, editar y eliminar productos usando
                    autorización por token JWT.
                </p>
            </section>

            {message && (
                <div className="mb-6 rounded-2xl border border-gray-200 bg-white px-5 py-4 text-sm font-medium text-gray-700 shadow-sm">
                    {message}
                </div>
            )}

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                <section className="lg:col-span-1">
                    <div className="rounded-[2rem] border border-gray-200 bg-white p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-gray-950">
                            {editingId ? "Editar producto" : "Crear producto"}
                        </h2>

                        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                            <div>
                                <label className="text-sm font-medium text-gray-700">
                                    Nombre
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.nombre}
                                    onChange={(e) =>
                                        setFormData({ ...formData, nombre: e.target.value })
                                    }
                                    className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none transition focus:border-gray-950 focus:bg-white"
                                />
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-700">
                                    Precio
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    required
                                    value={formData.precio}
                                    onChange={(e) =>
                                        setFormData({ ...formData, precio: e.target.value })
                                    }
                                    className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none transition focus:border-gray-950 focus:bg-white"
                                />
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-700">
                                    Categoría
                                </label>
                                <select
                                    value={formData.CategoryId}
                                    onChange={(e) =>
                                        setFormData({ ...formData, CategoryId: e.target.value })
                                    }
                                    className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none transition focus:border-gray-950 focus:bg-white"
                                >
                                    <option value="">Sin categoría</option>
                                    {categories.map((category) => (
                                        <option key={category.id} value={category.id}>
                                            {category.nombre}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-700">
                                    URL de imagen
                                </label>
                                <input
                                    type="url"
                                    value={formData.imageUrl}
                                    onChange={(e) =>
                                        setFormData({ ...formData, imageUrl: e.target.value })
                                    }
                                    className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none transition focus:border-gray-950 focus:bg-white"
                                    placeholder="https://..."
                                />
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-700">
                                    Descripción
                                </label>
                                <textarea
                                    rows={4}
                                    value={formData.descripcion}
                                    onChange={(e) =>
                                        setFormData({ ...formData, descripcion: e.target.value })
                                    }
                                    className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none transition focus:border-gray-950 focus:bg-white"
                                />
                            </div>

                            <div className="flex gap-3">
                                <button
                                    type="submit"
                                    className="flex-1 rounded-2xl bg-gray-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
                                >
                                    {editingId ? "Actualizar" : "Crear"}
                                </button>

                                {editingId && (
                                    <button
                                        type="button"
                                        onClick={resetForm}
                                        className="rounded-2xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-100"
                                    >
                                        Cancelar
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>
                </section>

                <section className="lg:col-span-2">
                    <div className="overflow-hidden rounded-[2rem] border border-gray-200 bg-white shadow-sm">
                        <div className="border-b border-gray-200 px-6 py-5">
                            <h2 className="text-xl font-bold text-gray-950">
                                Lista de productos
                            </h2>
                            <p className="mt-1 text-sm text-gray-500">
                                Total registrados: {products.length}
                            </p>
                        </div>

                        <div className="divide-y divide-gray-200">
                            {products.length === 0 ? (
                                <div className="p-8 text-center text-gray-500">
                                    No hay productos registrados.
                                </div>
                            ) : (
                                products.map((product) => {
                                    const image = product.imageUrl || product.ImageUrl;

                                    return (
                                        <article
                                            key={product.id}
                                            className="grid grid-cols-1 gap-4 p-5 transition hover:bg-gray-50 sm:grid-cols-[96px_1fr_auto]"
                                        >
                                            <div className="h-24 w-24 overflow-hidden rounded-3xl bg-gray-100">
                                                {image ? (
                                                    <img
                                                        src={image}
                                                        alt={product.nombre}
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="flex h-full w-full items-center justify-center text-xs text-gray-400">
                                                        Sin imagen
                                                    </div>
                                                )}
                                            </div>

                                            <div>
                                                <h3 className="font-bold text-gray-950">
                                                    {product.nombre}
                                                </h3>

                                                <p className="mt-1 text-sm text-gray-500">
                                                    {product.Category?.nombre || "Sin categoría"}
                                                </p>

                                                <p className="mt-2 text-lg font-bold text-gray-950">
                                                    S/ {Number(product.precio).toFixed(2)}
                                                </p>

                                                {product.descripcion && (
                                                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-500">
                                                        {product.descripcion}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="flex items-start gap-2 sm:flex-col">
                                                <button
                                                    onClick={() => handleEdit(product)}
                                                    className="rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 transition hover:bg-gray-100"
                                                >
                                                    Editar
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(product.id)}
                                                    className="rounded-full border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                                                >
                                                    Eliminar
                                                </button>
                                            </div>
                                        </article>
                                    );
                                })
                            )}
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}