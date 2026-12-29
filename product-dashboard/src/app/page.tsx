import Link from "next/link";
import { products } from "@/data/products";

export default function HomePage() {
  const totalProducts = products.length;
  const activeProducts = products.filter((product) => product.isActive).length;
  const totalStock = products.reduce((sum, product) => sum + product.stock, 0);

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <section className="mb-8">
        <h1 className="text-3xl font-bold text-zinc-900">
          Product Inventory Dashboard
        </h1>
        <p className="mt-2 text-zinc-600">
          Track product catalog items, active status, and available stock levels.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-zinc-500">Total Products</p>
          <p className="mt-2 text-3xl font-bold text-zinc-900">
            {totalProducts}
          </p>
        </div>

        <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-zinc-500">Active Products</p>
          <p className="mt-2 text-3xl font-bold text-zinc-900">
            {activeProducts}
          </p>
        </div>

        <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-zinc-500">Total Stock</p>
          <p className="mt-2 text-3xl font-bold text-zinc-900">{totalStock}</p>
        </div>
      </section>

      <div className="mt-8">
        <Link
          href="/products"
          className="inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Browse Products
        </Link>
      </div>
    </main>
  );
}
