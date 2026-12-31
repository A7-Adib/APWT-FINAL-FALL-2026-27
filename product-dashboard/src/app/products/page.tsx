"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import axios from "axios";
import Button from "@/custom_components/Button";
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

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function fetchAllProducts() {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_BASE_URL}/products`);
      const list = extractProductList(response.data);
      setProducts(sortNewestFirst(list));
    } catch (err) {
      setError(getErrorMessage(err, "Failed to load products."));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;

    async function loadInitialProducts() {
      try {
        const response = await axios.get(`${API_BASE_URL}/products`);
        if (!active) {
          return;
        }
        const list = extractProductList(response.data);
        setProducts(sortNewestFirst(list));
      } catch (err) {
        if (!active) {
          return;
        }
        setError(getErrorMessage(err, "Failed to load products."));
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadInitialProducts();

    return () => {
      active = false;
    };
  }, []);

  async function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = keyword.trim();

    if (!trimmed) {
      await fetchAllProducts();
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_BASE_URL}/products/search`, {
        params: { keyword: trimmed },
      });
      const list = extractProductList(response.data);
      setProducts(sortNewestFirst(list));
    } catch (err) {
      setError(getErrorMessage(err, "Failed to search products."));
    } finally {
      setLoading(false);
    }
  }

  function handleProductUpdated(updated: Product) {
    setProducts((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item))
    );
  }

  function handleProductDeleted(deletedId: number) {
    setProducts((prev) => prev.filter((item) => item.id !== deletedId));
  }

  const categories = Array.from(
    new Set(products.map((product) => product.category))
  );

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
            Products
          </h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            Manage and search products from the NestJS inventory API.
          </p>
        </div>

        <Link
          href="/products/new"
          className="rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
        >
          Add Product
        </Link>
      </div>

      {categories.length > 0 && (
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
            Categories:
          </span>
          {categories.map((category) => (
            <Link
              key={category}
              href={`/products/category/${encodeURIComponent(category)}`}
              className="rounded-full border border-zinc-300 bg-white px-3 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              {category}
            </Link>
          ))}
        </div>
      )}

      <form onSubmit={handleSearch} className="mb-8 flex flex-wrap gap-3">
        <label htmlFor="product-search" className="sr-only">
          Search products
        </label>
        <input
          id="product-search"
          type="text"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          placeholder="Search products by keyword..."
          className="min-w-[220px] flex-1 rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        />
        <Button type="submit" variant="primary">
          Search
        </Button>
      </form>

      {loading ? (
        <div
          aria-label="Loading products"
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
