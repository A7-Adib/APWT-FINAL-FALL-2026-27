"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import type { Product } from "@/types/product";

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

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadStats() {
      try {
        const response = await axios.get(`${API_BASE_URL}/products`);
        if (!active) {
          return;
        }
        setProducts(extractProductList(response.data));
      } catch (err) {
        if (!active) {
          return;
        }
        setError(getErrorMessage(err, "Failed to load inventory statistics."));
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadStats();

    return () => {
      active = false;
    };
  }, []);

  const totalProducts = products.length;
  const activeProducts = products.filter((product) => product.isActive).length;
  const totalStock = products.reduce(
    (sum, product) => sum + Number(product.stock ?? 0),
    0
  );

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <section className="mb-8">
        <h1 className="text-4xl font-extrabold text-brand">
          Product Inventory Dashboard
        </h1>
        <p className="mt-2 text-zinc-600">
          Track product catalog items, active status, and available stock levels.
        </p>
      </section>

      {loading ? (
        <p className="text-zinc-600">Loading...</p>
      ) : error ? (
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-800"
        >
          {error}
        </div>
      ) : (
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
            <p className="mt-2 text-3xl font-bold text-zinc-900">
              {totalStock}
            </p>
          </div>
        </section>
      )}

      <div className="mt-8">
        <Link
          href="/products"
          className="inline-block rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
        >
          Browse Products
        </Link>
      </div>
    </main>
  );
}
