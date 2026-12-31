"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import axios from "axios";
import ProductCard from "@/custom_components/ProductCard";
import type { Product } from "@/types/product";

const API_BASE_URL = "http://localhost:4000";

function sortNewestFirst(items: Product[]): Product[] {
  return [...items].sort((a, b) => {
    const timeDiff =
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    if (!Number.isNaN(timeDiff) && timeDiff !== 0) {
      return timeDiff;
    }
    return b.id - a.id;
  });
}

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

export default function CategoryProductsPage() {
  const params = useParams<{ category: string }>();
  const rawCategory = params?.category ?? "";
  const categoryName = decodeURIComponent(rawCategory);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!categoryName) {
      return;
    }

    let active = true;

    async function loadCategoryProducts() {
      try {
        const response = await axios.get(
          `${API_BASE_URL}/products/category/${encodeURIComponent(categoryName)}`
        );
        if (!active) {
          return;
        }
        const list = extractProductList(response.data);
        setProducts(sortNewestFirst(list));
      } catch (err) {
        if (!active) {
          return;
        }
        setError(getErrorMessage(err, "Failed to load category products."));
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadCategoryProducts();

    return () => {
      active = false;
    };
  }, [categoryName]);

  function handleProductUpdated(updated: Product) {
    setProducts((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item))
    );
  }

  function handleProductDeleted(deletedId: number) {
    setProducts((prev) => prev.filter((item) => item.id !== deletedId));
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-6">
        <Link
          href="/products"
          className="text-sm font-medium text-brand hover:text-brand-dark hover:underline dark:text-blue-400"
        >
          Back to products
        </Link>
        <h1 className="mt-3 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          Category: {categoryName}
        </h1>
      </div>

      {loading ? (
        <div
          aria-label="Loading category products"
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-52 animate-pulse rounded-lg border border-zinc-200 bg-zinc-200/70 p-5 dark:border-zinc-800 dark:bg-zinc-800/70"
            />
          ))}
        </div>
      ) : error ? (
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-800 dark:border-red-800 dark:bg-red-950/50 dark:text-red-300"
        >
          {error}
        </div>
      ) : products.length === 0 ? (
        <p className="text-zinc-600 dark:text-zinc-400">No products yet</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onUpdated={handleProductUpdated}
              onDeleted={handleProductDeleted}
            />
          ))}
        </div>
      )}
    </main>
  );
}
