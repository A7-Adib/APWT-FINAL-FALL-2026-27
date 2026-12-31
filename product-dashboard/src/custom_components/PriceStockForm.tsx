"use client";

import { useState, type FormEvent } from "react";
import axios from "axios";
import Button from "@/custom_components/Button";

const API_BASE_URL = "http://localhost:4000";

type PriceStockFormProps = {
  productId: number;
  initialPrice: number | string;
  initialStock: number;
  onUpdated: () => Promise<void>;
};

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
  return ["Failed to update price and stock."];
}

export default function PriceStockForm({
  productId,
  initialPrice,
  initialStock,
  onUpdated,
}: PriceStockFormProps) {
  const [price, setPrice] = useState(String(initialPrice));
  const [stock, setStock] = useState(String(initialStock));
  const [errors, setErrors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [attempted, setAttempted] = useState(false);

  const isPriceInvalid =
    attempted && (price.trim() === "" || Number(price) <= 0 || Number.isNaN(Number(price)));
  const isStockInvalid =
    attempted && (stock.trim() === "" || Number(stock) < 0 || Number.isNaN(Number(stock)));

  function inputClass(invalid: boolean): string {
    return `mt-1 w-full rounded-md border px-3 py-2 text-sm text-zinc-900 bg-white focus:outline-none focus:ring-2 dark:bg-zinc-950 dark:text-zinc-100 ${
      invalid
        ? "border-red-500 focus:border-red-500 focus:ring-red-500/30 dark:border-red-500"
        : "border-zinc-300 focus:border-brand focus:ring-brand/30 dark:border-zinc-700"
    }`;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);
    setErrors([]);
    setSuccess(false);
    setSubmitting(true);

    try {
      await axios.patch(`${API_BASE_URL}/products/${productId}`, {
        price: Number(price),
        stock: Number(stock),
      });
      await onUpdated();
      setSuccess(true);
    } catch (err) {
      setErrors(extractErrorMessages(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 space-y-4 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
    >
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
        Quick Update: Price &amp; Stock
      </h2>

      {errors.length > 0 && (
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-800 dark:border-red-800 dark:bg-red-950/50 dark:text-red-300"
        >
          <ul className="list-disc space-y-1 pl-5">
            {errors.map((message, index) => (
              <li key={`${message}-${index}`}>{message}</li>
            ))}
          </ul>
        </div>
      )}

      {success && (
        <p className="text-sm font-medium text-green-700 dark:text-green-400">
          Price and stock updated.
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="patch-price"
            className="block text-sm font-medium text-zinc-700 dark:text-zinc-200"
          >
            Price
          </label>
          <input
            id="patch-price"
            type="number"
            step="0.01"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            aria-invalid={isPriceInvalid}
            className={inputClass(isPriceInvalid)}
          />
        </div>

        <div>
          <label
            htmlFor="patch-stock"
            className="block text-sm font-medium text-zinc-700 dark:text-zinc-200"
          >
            Stock
          </label>
          <input
            id="patch-stock"
            type="number"
            value={stock}
            onChange={(event) => setStock(event.target.value)}
            aria-invalid={isStockInvalid}
            className={inputClass(isStockInvalid)}
          />
        </div>
      </div>

      <Button type="submit" variant="primary" disabled={submitting}>
        {submitting ? "Updating..." : "Update"}
      </Button>
    </form>
  );
}
