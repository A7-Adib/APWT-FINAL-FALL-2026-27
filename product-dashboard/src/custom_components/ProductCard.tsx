"use client";

import { useState } from "react";
import Link from "next/link";
import axios from "axios";
import Button from "@/custom_components/Button";
import type { Product } from "@/types/product";

const API_BASE_URL = "http://localhost:4000";

type ProductCardProps = {
  product: Product;
  onUpdated?: (updated: Product) => void;
  onDeleted?: (deletedId: number) => void;
};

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

function formatAxiosError(err: unknown, fallback: string): string {
  if (axios.isAxiosError(err)) {
    const message = err.response?.data?.message;
    if (Array.isArray(message)) {
      return message.map(String).join(", ");
    }
    if (typeof message === "string" && message.trim()) {
      return message;
    }
    if (err.message) {
      return err.message;
    }
  }
  return fallback;
}

export default function ProductCard({
  product,
  onUpdated,
  onDeleted,
}: ProductCardProps) {
  const [isActive, setIsActive] = useState(product.isActive);
  const [toggling, setToggling] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const currentActive = onUpdated ? product.isActive : isActive;
  const isLowStock = Number(product.stock) < 10;

  async function handleToggleActive() {
    setToggling(true);
    setActionError(null);
    try {
      const response = await axios.patch(
        `${API_BASE_URL}/products/${product.id}/toggle`
      );
      const updated = extractProduct(response.data);
      const nextActive = updated ? updated.isActive : !currentActive;
      setIsActive(nextActive);
      if (onUpdated) {
        onUpdated(updated ?? { ...product, isActive: nextActive });
      }
    } catch (err) {
      setActionError(formatAxiosError(err, "Failed to toggle product status."));
    } finally {
      setToggling(false);
    }
  }

  async function handleDelete() {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?`
    );
    if (!confirmed) {
      return;
    }

    setDeleting(true);
    setActionError(null);
    try {
      await axios.delete(`${API_BASE_URL}/products/${product.id}`);
      if (onDeleted) {
        onDeleted(product.id);
      }
    } catch (err) {
      setActionError(formatAxiosError(err, "Failed to delete product."));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <article
      className={`flex flex-col gap-3 rounded-lg border border-zinc-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 ${
        currentActive ? "" : "opacity-60"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            {product.name}
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {product.category}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-1.5">
          <span
            className={
              currentActive
                ? "rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-800 dark:bg-green-950/60 dark:text-green-300"
                : "rounded-full bg-zinc-200 px-2.5 py-0.5 text-xs font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
            }
          >
            {currentActive ? "Active" : "Inactive"}
          </span>

          {isLowStock && (
            <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700 dark:bg-red-950/60 dark:text-red-300">
              Low stock
            </span>
          )}
        </div>
      </div>

      <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
        {product.description ?? "No description"}
      </p>

      <div className="flex items-center justify-between border-t border-zinc-200 pt-3 text-sm font-medium text-zinc-900 dark:border-zinc-800 dark:text-zinc-100">
        <span>Price: ${Number(product.price).toFixed(2)}</span>
        <span>Stock: {product.stock}</span>
      </div>

      {actionError && (
        <p
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:border-red-800 dark:bg-red-950/50 dark:text-red-300"
        >
          {actionError}
        </p>
      )}

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
        <Link
          href={`/products/${product.id}`}
          className="text-sm font-semibold text-brand hover:text-brand-dark hover:underline dark:text-blue-400 dark:hover:text-blue-300"
        >
          View details
        </Link>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            onClick={handleToggleActive}
            disabled={toggling || deleting}
            className="px-2.5 py-1.5 text-xs"
          >
            {toggling ? "Updating..." : "Toggle Active"}
          </Button>
          <Button
            variant="danger"
            onClick={handleDelete}
            disabled={deleting || toggling}
            className="px-2.5 py-1.5 text-xs"
          >
            {deleting ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </div>
    </article>
  );
}
