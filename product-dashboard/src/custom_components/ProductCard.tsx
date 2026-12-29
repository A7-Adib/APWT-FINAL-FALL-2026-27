"use client";

import { useState } from "react";
import Link from "next/link";
import axios from "axios";
import type { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

const API_BASE_URL = "http://localhost:4000";

type ProductCardProps = {
  product: Product;
  onUpdated?: (updated: Product) => void;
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

export default function ProductCard({ product, onUpdated }: ProductCardProps) {
  const [isActive, setIsActive] = useState(product.isActive);
  const [toggling, setToggling] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const currentActive = onUpdated ? product.isActive : isActive;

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
      if (axios.isAxiosError(err)) {
        const message = err.response?.data?.message;
        setActionError(
          Array.isArray(message)
            ? message.join(", ")
            : typeof message === "string"
              ? message
              : err.message || "Failed to toggle product status."
        );
      } else {
        setActionError("Failed to toggle product status.");
      }
    } finally {
      setToggling(false);
    }
  }

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>{product.name}</h2>
          <p className={styles.category}>{product.category}</p>
        </div>
        <span
          className={`${styles.status} ${
            currentActive ? styles.active : styles.inactive
          }`}
        >
          {currentActive ? "Active" : "Inactive"}
        </span>
      </div>

      <p className={styles.description}>
        {product.description ?? "No description"}
      </p>

      <div className={styles.meta}>
        <span>Price: ${Number(product.price).toFixed(2)}</span>
        <span>Stock: {product.stock}</span>
      </div>

      {actionError && <p className={styles.errorText}>{actionError}</p>}

      <div className={styles.actions}>
        <Link href={`/products/${product.id}`} className={styles.link}>
          View details
        </Link>
        <button
          type="button"
          onClick={handleToggleActive}
          disabled={toggling}
          className={styles.toggleBtn}
        >
          {toggling ? "Updating..." : "Toggle Active"}
        </button>
      </div>
    </article>
  );
}
