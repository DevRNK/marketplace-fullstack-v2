import Link from "next/link";
import { ApiResponse, Category, Product } from "@/types/product";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

async function getProducts(categoryId?: string): Promise<Product[]> {
  try {
    const url = categoryId
      ? `${API_URL}/products?categoryId=${categoryId}`
      : `${API_URL}/products`;

    const res = await fetch(url, {
      cache: "no-store",
    });

    if (!res.ok) return [];

    const data: ApiResponse<Product[]> = await res.json();
    return data.success ? data.data : [];
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

async function getCategories(): Promise<Category[]> {
  try {
    const res = await fetch(`${API_URL}/categories`, {
      cache: "no-store",
    });

    if (!res.ok) return [];

    const data: ApiResponse<Category[]> = await res.json();
    return data.success ? data.data : [];
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  const [products, categories] = await Promise.all([
    getProducts(category),
    getCategories(),
  ]);

  const selectedCategory = categories.find(
    (item) => String(item.id) === String(category)
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="overflow-hidden rounded-[2rem] border border-gray-200 bg-white p-8 shadow-sm sm:p-10">
        <div className="max-w-3xl">
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-950 sm:text-5xl">
            Mini Marketplace
          </h1>

          <p className="mt-5 text-base leading-7 text-gray-600">
            Catálogo de productos consumido desde un backend en Node.js,
            Express, Sequelize y Railway, con una interfaz minimalista en
            Next.js.
          </p>
        </div>
      </section>

      <section className="mt-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-950">
              {selectedCategory
                ? `Categoría: ${selectedCategory.nombre}`
                : "Productos disponibles"}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Filtra los productos por categoría y revisa su detalle.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/"
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                !category
                  ? "bg-gray-950 text-white"
                  : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-100"
              }`}
            >
              Todos
            </Link>

            {categories.map((item) => (
              <Link
                key={item.id}
                href={`/?category=${item.id}`}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  String(category) === String(item.id)
                    ? "bg-gray-950 text-white"
                    : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-100"
                }`}
              >
                {item.nombre}
              </Link>
            ))}
          </div>
        </div>

        {products.length === 0 ? (
          <div className="mt-8 rounded-[2rem] border border-gray-200 bg-white px-6 py-16 text-center shadow-sm">
            <p className="text-gray-500">No hay productos disponibles.</p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => {
              const image = product.imageUrl || product.ImageUrl;

              return (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  className="group overflow-hidden rounded-[2rem] border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-gray-200/70"
                >
                  <div className="h-56 bg-gray-100">
                    {image ? (
                      <img
                        src={image}
                        alt={product.nombre}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                        <span className="text-sm font-medium text-gray-400">
                          Sin imagen
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    {product.Category && (
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
                        {product.Category.nombre}
                      </span>
                    )}

                    <h3 className="mt-4 text-xl font-bold text-gray-950">
                      {product.nombre}
                    </h3>

                    <p className="mt-3 text-2xl font-bold text-gray-950">
                      S/ {Number(product.precio).toFixed(2)}
                    </p>

                    {product.descripcion && (
                      <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-500">
                        {product.descripcion}
                      </p>
                    )}

                    <p className="mt-5 text-sm font-semibold text-gray-950">
                      Ver detalle →
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}