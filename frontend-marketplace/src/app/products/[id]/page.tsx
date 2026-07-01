import Link from "next/link";
import { notFound } from "next/navigation";
import { ApiResponse, Product } from "@/types/product";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

async function getProduct(id: string): Promise<Product | null> {
    try {
        const res = await fetch(`${API_URL}/products/${id}`, {
            cache: "no-store",
        });

        if (!res.ok) return null;

        const data: ApiResponse<Product> = await res.json();
        return data.success ? data.data : null;
    } catch (error) {
        console.error("Error fetching product:", error);
        return null;
    }
}

export default async function ProductDetailsPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const product = await getProduct(id);

    if (!product) {
        notFound();
    }

    const image = product.imageUrl || product.ImageUrl;

    return (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <Link
                href="/"
                className="inline-flex rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-950"
            >
                ← Volver a productos
            </Link>

            <section className="mt-8 grid grid-cols-1 overflow-hidden rounded-[2rem] border border-gray-200 bg-white shadow-sm lg:grid-cols-2">
                <div className="h-80 bg-gray-100 lg:h-full">
                    {image ? (
                        <img
                            src={image}
                            alt={product.nombre}
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                            <span className="text-sm font-medium text-gray-400">
                                Sin imagen disponible
                            </span>
                        </div>
                    )}
                </div>

                <div className="p-8 sm:p-10">
                    {product.Category && (
                        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
                            {product.Category.nombre}
                        </span>
                    )}

                    <h1 className="mt-5 text-4xl font-bold tracking-tight text-gray-950">
                        {product.nombre}
                    </h1>

                    <p className="mt-5 text-4xl font-bold text-gray-950">
                        S/ {Number(product.precio).toFixed(2)}
                    </p>

                    <div className="mt-8 border-t border-gray-200 pt-8">
                        <h2 className="text-lg font-bold text-gray-950">Descripción</h2>

                        <p className="mt-3 leading-7 text-gray-600">
                            {product.descripcion || "Este producto no tiene descripción."}
                        </p>
                    </div>

                    <div className="mt-8 rounded-3xl bg-gray-50 p-5 text-sm text-gray-500">
                        <p>
                            Categoría: {product.Category?.nombre || "Sin categoría asignada"}
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}