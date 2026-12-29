"use client";

import { useState, type FormEvent } from "react";
import axios from "axios";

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

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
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
      className="mt-6 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm space-y-4"
    >
      <h2 className="text-lg font-semibold text-zinc-900">
        Quick Update: Price &amp; Stock
      </h2>

      {errors.length > 0 && (
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-800"
        >
          <ul className="list-disc pl-5 space-y-1">
            {errors.map((message, index) => (
              <li key={`${message}-${index}`}>{message}</li>
            ))}
          </ul>
        </div>
      )}

      {success && (
        <p className="text-sm font-medium text-green-700">
          Price and stock updated.
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="patch-price"
            className="block text-sm font-medium text-zinc-700"
          >
            Price
          </label>
          <input
            id="patch-price"
            type="number"
            step="0.01"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="patch-stock"
            className="block text-sm font-medium text-zinc-700"
          >
            Stock
          </label>
          <input
            id="patch-stock"
            type="number"
            value={stock}
            onChange={(event) => setStock(event.target.value)}
            className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitting ? "Updating..." : "Update"}
      </button>
    </form>
  );
}
