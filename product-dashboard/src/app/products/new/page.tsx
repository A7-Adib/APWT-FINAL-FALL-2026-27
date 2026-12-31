"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import ProductForm, {
  type ProductFormValues,
} from "@/custom_components/ProductForm";

const API_BASE_URL = "http://localhost:4000";

function extractErrorMessages(error: unknown): string[] {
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
  return ["Failed to create product."];
}

export default function NewProductPage() {
  const router = useRouter();
  const [errors, setErrors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  async function handleCreateProduct(values: ProductFormValues) {
    setErrors([]);
    setSubmitting(true);

    const payload: Record<string, unknown> = {
      name: values.name.trim(),
      price: Number(values.price),
      category: values.category.trim(),
      isActive: values.isActive,
    };

    if (values.description.trim() !== "") {
      payload.description = values.description.trim();
    }

    if (values.stock.trim() !== "") {
      payload.stock = Number(values.stock);
    }

    try {
      await axios.post(`${API_BASE_URL}/products`, payload);
      router.push("/products");
    } catch (err) {
      setErrors(extractErrorMessages(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
            Add Product
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Create a new product in the inventory API.
          </p>
        </div>
        <Link
          href="/products"
          className="text-sm font-medium text-brand hover:text-brand-dark hover:underline dark:text-blue-400"
        >
          Back to products
        </Link>
      </div>

      <ProductForm
        initialValues={{
          name: "",
          description: "",
          price: "",
          stock: "",
          category: "",
          isActive: true,
        }}
        onSubmit={handleCreateProduct}
        submitLabel="Create Product"
        errors={errors}
        submitting={submitting}
      />
    </main>
  );
}
