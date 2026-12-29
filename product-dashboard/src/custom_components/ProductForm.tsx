"use client";

import { useState, type FormEvent } from "react";

export type ProductFormValues = {
  name: string;
  description: string;
  price: string;
  stock: string;
  category: string;
  isActive: boolean;
};

type ProductFormProps = {
  initialValues: ProductFormValues;
  onSubmit: (values: ProductFormValues) => Promise<void>;
  submitLabel?: string;
  errors?: string[];
  submitting?: boolean;
};

export default function ProductForm({
  initialValues,
  onSubmit,
  submitLabel = "Save Product",
  errors = [],
  submitting = false,
}: ProductFormProps) {
  const [name, setName] = useState(initialValues.name);
  const [description, setDescription] = useState(initialValues.description);
  const [price, setPrice] = useState(initialValues.price);
  const [stock, setStock] = useState(initialValues.stock);
  const [category, setCategory] = useState(initialValues.category);
  const [isActive, setIsActive] = useState(initialValues.isActive);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await onSubmit({
      name,
      description,
      price,
      stock,
      category,
      isActive,
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm"
    >
      {errors.length > 0 && (
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-800"
        >
          <ul className="list-disc pl-5 space-y-1">
            {errors.map((message, index) => (
              <li key={`${message}-${index}`}>{message}</li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <label
          htmlFor="product-name"
          className="block text-sm font-medium text-zinc-700"
        >
          Name
        </label>
        <input
          id="product-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="e.g., iPhone 20 pro max"
          className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-blue-600 focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="product-description"
          className="block text-sm font-medium text-zinc-700"
        >
          Description (optional)
        </label>
        <textarea
          id="product-description"
          rows={3}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Short product description"
          className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-blue-600 focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="product-price"
            className="block text-sm font-medium text-zinc-700"
          >
            Price
          </label>
          <input
            id="product-price"
            type="number"
            step="0.01"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            placeholder="e.g., 1299.99"
            className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="product-stock"
            className="block text-sm font-medium text-zinc-700"
          >
            Stock (optional)
          </label>
          <input
            id="product-stock"
            type="number"
            value={stock}
            onChange={(event) => setStock(event.target.value)}
            placeholder="e.g., 100"
            className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="product-category"
          className="block text-sm font-medium text-zinc-700"
        >
          Category
        </label>
        <input
          id="product-category"
          type="text"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          placeholder="e.g., Electronics"
          className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-blue-600 focus:outline-none"
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          id="product-active"
          type="checkbox"
          checked={isActive}
          onChange={(event) => setIsActive(event.target.checked)}
          className="h-4 w-4 rounded border-zinc-300 text-blue-600 focus:ring-blue-600"
        />
        <label
          htmlFor="product-active"
          className="text-sm font-medium text-zinc-700"
        >
          Active
        </label>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitting ? "Submitting..." : submitLabel}
      </button>
    </form>
  );
}
