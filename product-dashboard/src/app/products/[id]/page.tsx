"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import axios from "axios";
import type { Product } from "@/types/product";

const API_BASE_URL = "http://localhost:4000";

function extractProduct(payload: unknown): Product | null {
  if (payload && typeof payload === "object") {
    if ("data" in payload && (payload as { data: unknown }).data) {
      return (payload as { data: Product }).data;
    }
    if ("id" in payload) {
      return payload as Product;
    }
  }
  return null;
}

export default function ProductDetailsPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      return;
    }

    let active = true;

    async function loadProduct() {
      try {
        const response = await axios.get(`${API_BASE_URL}/products/${id}`);
        if (!active) {
          return;
        }
        const item = extractProduct(response.data);
        if (!item) {
          setError("Product not found");
        } else {
          setProduct(item);
        }
      } catch (err) {
        if (!active) {
          return;
        }
        if (axios.isAxiosError(err)) {
          const apiMessage = err.response?.data?.message;
          const formattedMessage = Array.isArray(apiMessage)
            ? apiMessage.join(", ")
            : apiMessage;

          if (err.response?.status === 404) {
            setError(
              typeof formattedMessage === "string" && formattedMessage.trim()
                ? formattedMessage
                : "Product not found"
            );
          } else {
            setError(
              typeof formattedMessage === "string" && formattedMessage.trim()
                ? formattedMessage
                : err.message || "Failed to load product."
            );
          }
        } else {
          setError("Failed to load product.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      active = false;
    };
  }, [id]);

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

      {loading ? (
        <p className="text-zinc-600">Loading...</p>
      ) : error ? (
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-800"
        >
          {error}
        </div>
      ) : product ? (
        <article className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-zinc-900">
                {product.name}
              </h1>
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
              <dt className="text-xs font-medium uppercase text-zinc-500">
                ID
              </dt>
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
              <dd className="mt-1 text-sm text-zinc-900">
                {product.createdAt}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium uppercase text-zinc-500">
                Updated At
              </dt>
              <dd className="mt-1 text-sm text-zinc-900">
                {product.updatedAt}
              </dd>
            </div>
          </dl>
        </article>
      ) : null}
    </main>
  );
}
