import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((item) => String(item.id) === id);

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <div className="mb-6">
        <Link
          href="/products"
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          Back to products
        </Link>
      </div>

      <article className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-zinc-900">{product.name}</h1>
            <p className="mt-1 text-sm text-zinc-500">
              Category: {product.category}
            </p>
          </div>
          <span
            className={
              product.isActive
                ? "rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800"
                : "rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-700"
            }
          >
            {product.isActive ? "Active" : "Inactive"}
          </span>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-zinc-200 pt-6 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium uppercase text-zinc-500">ID</dt>
            <dd className="mt-1 text-sm text-zinc-900">{product.id}</dd>
          </div>

          <div>
            <dt className="text-xs font-medium uppercase text-zinc-500">
              Price
            </dt>
            <dd className="mt-1 text-sm text-zinc-900">
              ${Number(product.price).toFixed(2)}
            </dd>
          </div>

          <div>
            <dt className="text-xs font-medium uppercase text-zinc-500">
              Stock
            </dt>
            <dd className="mt-1 text-sm text-zinc-900">{product.stock}</dd>
          </div>

          <div>
            <dt className="text-xs font-medium uppercase text-zinc-500">
              Status
            </dt>
            <dd className="mt-1 text-sm text-zinc-900">
              {product.isActive ? "Active" : "Inactive"}
            </dd>
          </div>

          <div className="sm:col-span-2">
            <dt className="text-xs font-medium uppercase text-zinc-500">
              Description
            </dt>
            <dd className="mt-1 text-sm text-zinc-900">
              {product.description ?? "No description"}
            </dd>
          </div>

          <div>
            <dt className="text-xs font-medium uppercase text-zinc-500">
              Created At
            </dt>
            <dd className="mt-1 text-sm text-zinc-900">{product.createdAt}</dd>
          </div>

          <div>
            <dt className="text-xs font-medium uppercase text-zinc-500">
              Updated At
            </dt>
            <dd className="mt-1 text-sm text-zinc-900">{product.updatedAt}</dd>
          </div>
        </dl>
      </article>
    </main>
  );
}
