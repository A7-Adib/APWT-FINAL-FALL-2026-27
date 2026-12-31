"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import ProductForm, {
  type ProductFormValues,
} from "@/custom_components/ProductForm";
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

function extractErrorMessages(error: unknown, fallback: string): string[] {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message;
    if (Array.isArray(message)) {
      return message.map(String);
    }
    if (typeof message === "string" && message.trim()) {
      return [message];
    }
    if (error.message) {
      return [error.message];
    }
  }
  return [fallback];
}

export default function EditProductPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params?.id;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [submitErrors, setSubmitErrors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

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
          setLoadError("Product not found");
        } else {
          setProduct(item);
        }
      } catch (err) {
        if (!active) {
          return;
        }
        setLoadError(extractErrorMessages(err, "Failed to load product.").join(", "));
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

  async function handleUpdateProduct(values: ProductFormValues) {
    if (!id) {
      return;
    }
    setSubmitErrors([]);
    setSubmitting(true);

    const payload = {
      name: values.name.trim(),
      description: values.description.trim() || null,
      price: Number(values.price),
      stock: values.stock.trim() === "" ? 0 : Number(values.stock),
      category: values.category.trim(),
      isActive: values.isActive,
    };

    try {
      await axios.put(`${API_BASE_URL}/products/${id}`, payload);
      router.push(`/products/${id}`);
    } catch (err) {
      setSubmitErrors(extractErrorMessages(err, "Failed to update product."));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
            Edit Product
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Update all product fields via PUT.
          </p>
        </div>
        <Link
          href={id ? `/products/${id}` : "/products"}
          className="text-sm font-medium text-brand hover:text-brand-dark hover:underline dark:text-blue-400"
        >
          Back to details
        </Link>
      </div>

      {loading ? (
        <p className="text-zinc-600 dark:text-zinc-400">Loading...</p>
      ) : loadError ? (
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-800 dark:border-red-800 dark:bg-red-950/50 dark:text-red-300"
        >
          {loadError}
        </div>
      ) : product ? (
        <ProductForm
          key={product.id}
          initialValues={{
            name: product.name,
            description: product.description ?? "",
            price: String(product.price),
            stock: String(product.stock),
            category: product.category,
            isActive: product.isActive,
          }}
          onSubmit={handleUpdateProduct}
          submitLabel="Save Changes"
          errors={submitErrors}
          submitting={submitting}
        />
      ) : null}
    </main>
  );
}
