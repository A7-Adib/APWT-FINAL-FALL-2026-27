import Link from "next/link";
import axios from "axios";
import RenderInfo from "@/custom_components/RenderInfo";
import type { Product } from "@/types/product";

export const dynamic = "force-static";

const API_BASE_URL = "http://localhost:4000";

function extractProductList(payload: unknown): Product[] {
  if (Array.isArray(payload)) {
    return payload as Product[];
  }
  if (
    payload &&
    typeof payload === "object" &&
    "data" in payload &&
    Array.isArray((payload as { data: unknown }).data)
  ) {
    return (payload as { data: Product[] }).data;
  }
  return [];
}

function getErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message;
    if (Array.isArray(message)) {
      return message.join(", ");
    }
    if (typeof message === "string" && message.trim()) {
      return message;
    }
    if (error.message) {
      return error.message;
    }
  }
  return fallback;
}

export default async function SsgPage() {
  let products: Product[] = [];
  let error: string | null = null;

  try {
    const response = await axios.get(`${API_BASE_URL}/products`);
    products = extractProductList(response.data);
  } catch (err) {
    error = getErrorMessage(err, "Failed to load products during build.");
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <Link
        href="/rendering"
        className="text-sm font-medium text-brand hover:text-brand-dark hover:underline dark:text-blue-400"
      >
        Back to rendering modes
      </Link>

      <h1 className="mt-3 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
        SSG — Static Site Generation
      </h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Products are fetched once at build time and served as cached static
        HTML.
      </p>

      <div className="mt-4">
        <RenderInfo label="Static Site Generated (SSG)" />
      </div>

      <section className="mt-6">
        {error ? (
          <div
            role="alert"
            className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-800 dark:border-red-800 dark:bg-red-950/50 dark:text-red-300"
          >
            {error}
          </div>
        ) : products.length === 0 ? (
          <p className="text-zinc-600 dark:text-zinc-400">No products yet</p>
        ) : (
          <ul className="space-y-2 rounded-lg border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            {products.map((product) => (
              <li
                key={product.id}
                className="text-sm font-medium text-zinc-900 dark:text-zinc-100"
              >
                {product.name}
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
