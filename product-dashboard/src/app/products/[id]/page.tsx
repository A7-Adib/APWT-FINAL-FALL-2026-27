"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import axios from "axios";
import Button from "@/custom_components/Button";
import PriceStockForm from "@/custom_components/PriceStockForm";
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
  const [toggleError, setToggleError] = useState<string | null>(null);
  const [toggling, setToggling] = useState(false);

  const fetchProduct = useCallback(async () => {
    if (!id) {
      return;
    }
    try {
      const response = await axios.get(`${API_BASE_URL}/products/${id}`);
      const item = extractProduct(response.data);
      if (!item) {
        setError("Product not found");
      } else {
        setProduct(item);
        setError(null);
      }
    } catch (err) {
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
    }
  }, [id]);

  useEffect(() => {
    if (!id) {
      return;
    }

    let active = true;

    async function loadInitial() {
      await fetchProduct();
      if (active) {
        setLoading(false);
      }
    }

    loadInitial();

    return () => {
      active = false;
    };
  }, [id, fetchProduct]);

  async function handleToggleActive() {
    if (!product) {
      return;
    }
    setToggling(true);
    setToggleError(null);
    try {
      const response = await axios.patch(
        `${API_BASE_URL}/products/${product.id}/toggle`
      );
      const updated = extractProduct(response.data);
      if (updated) {
        setProduct(updated);
      } else {
        setProduct({ ...product, isActive: !product.isActive });
      }
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const message = err.response?.data?.message;
        setToggleError(
          Array.isArray(message)
            ? message.join(", ")
            : typeof message === "string"
              ? message
              : err.message || "Failed to toggle product status."
        );
      } else {
        setToggleError("Failed to toggle product status.");
      }
    } finally {
      setToggling(false);
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-6">
        <Link
          href="/products"
          className="text-sm font-medium text-brand hover:text-brand-dark hover:underline dark:text-blue-400"
        >
          Back to products
        </Link>
      </div>

      {loading ? (
        <p className="text-zinc-600 dark:text-zinc-400">Loading...</p>
      ) : error ? (
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-800 dark:border-red-800 dark:bg-red-950/50 dark:text-red-300"
        >
          {error}
        </div>
      ) : product ? (
        <>
          <article className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                  {product.name}
                </h1>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  Category: {product.category}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={
                    product.isActive
                      ? "rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800 dark:bg-green-950/60 dark:text-green-300"
                      : "rounded-full bg-zinc-200 px-3 py-1 text-xs font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  }
                >
                  {product.isActive ? "Active" : "Inactive"}
                </span>
                {Number(product.stock) < 10 && (
                  <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700 dark:bg-red-950/60 dark:text-red-300">
                    Low stock
                  </span>
                )}
                <Button
                  variant="secondary"
                  onClick={handleToggleActive}
                  disabled={toggling}
                  className="px-3 py-1.5 text-xs"
                >
                  {toggling ? "Updating..." : "Toggle Active"}
                </Button>
                <Link
                  href={`/products/${product.id}/edit`}
                  className="rounded-md bg-brand px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-dark"
                >
                  Edit
                </Link>
              </div>
            </div>

            {toggleError && (
              <div
                role="alert"
                className="mt-4 rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-800 dark:border-red-800 dark:bg-red-950/50 dark:text-red-300"
              >
                {toggleError}
              </div>
            )}

            <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-zinc-200 pt-6 sm:grid-cols-2 dark:border-zinc-800">
              <div>
                <dt className="text-xs font-medium uppercase text-zinc-500 dark:text-zinc-400">
                  ID
                </dt>
                <dd className="mt-1 text-sm text-zinc-900 dark:text-zinc-100">
                  {product.id}
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium uppercase text-zinc-500 dark:text-zinc-400">
                  Price
                </dt>
                <dd className="mt-1 text-sm text-zinc-900 dark:text-zinc-100">
                  ${Number(product.price).toFixed(2)}
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium uppercase text-zinc-500 dark:text-zinc-400">
                  Stock
                </dt>
                <dd className="mt-1 text-sm text-zinc-900 dark:text-zinc-100">
                  {product.stock}
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium uppercase text-zinc-500 dark:text-zinc-400">
                  Status
                </dt>
                <dd className="mt-1 text-sm text-zinc-900 dark:text-zinc-100">
                  {product.isActive ? "Active" : "Inactive"}
                </dd>
              </div>

              <div className="sm:col-span-2">
                <dt className="text-xs font-medium uppercase text-zinc-500 dark:text-zinc-400">
                  Description
                </dt>
                <dd className="mt-1 text-sm text-zinc-900 dark:text-zinc-100">
                  {product.description ?? "No description"}
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium uppercase text-zinc-500 dark:text-zinc-400">
                  Created At
                </dt>
                <dd className="mt-1 text-sm text-zinc-900 dark:text-zinc-100">
                  {product.createdAt}
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium uppercase text-zinc-500 dark:text-zinc-400">
                  Updated At
                </dt>
                <dd className="mt-1 text-sm text-zinc-900 dark:text-zinc-100">
                  {product.updatedAt}
                </dd>
              </div>
            </dl>
          </article>

          <PriceStockForm
            key={`${product.id}-${product.price}-${product.stock}`}
            productId={product.id}
            initialPrice={product.price}
            initialStock={product.stock}
            onUpdated={fetchProduct}
          />
        </>
      ) : null}
    </main>
  );
}
