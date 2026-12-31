"use client";

import { useState, type FormEvent } from "react";
import Button from "@/custom_components/Button";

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
  const [attempted, setAttempted] = useState(false);

  const isNameInvalid = attempted && name.trim() === "";
  const isPriceInvalid =
    attempted && (price.trim() === "" || Number(price) <= 0 || Number.isNaN(Number(price)));
  const isStockInvalid =
    attempted && stock.trim() !== "" && (Number(stock) < 0 || Number.isNaN(Number(stock)));
  const isCategoryInvalid = attempted && category.trim() === "";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);
    await onSubmit({
      name,
      description,
      price,
      stock,
      category,
      isActive,
    });
  }

  function inputClass(invalid: boolean): string {
    return `mt-1 w-full rounded-md border px-3 py-2 text-sm text-zinc-900 bg-white focus:outline-none focus:ring-2 dark:bg-zinc-950 dark:text-zinc-100 ${
      invalid
        ? "border-red-500 focus:border-red-500 focus:ring-red-500/30 dark:border-red-500"
        : "border-zinc-300 focus:border-brand focus:ring-brand/30 dark:border-zinc-700"
    }`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
    >
      {errors.length > 0 && (
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-800 dark:border-red-800 dark:bg-red-950/50 dark:text-red-300"
        >
          <ul className="list-disc space-y-1 pl-5">
            {errors.map((message, index) => (
              <li key={`${message}-${index}`}>{message}</li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <label
          htmlFor="product-name"
          className="block text-sm font-medium text-zinc-700 dark:text-zinc-200"
        >
          Name
        </label>
        <input
          id="product-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-invalid={isNameInvalid}
          placeholder="e.g., iPhone 20 pro max"
          className={inputClass(isNameInvalid)}
        />
      </div>

      <div>
        <label
          htmlFor="product-description"
          className="block text-sm font-medium text-zinc-700 dark:text-zinc-200"
        >
          Description (optional)
        </label>
        <textarea
          id="product-description"
          rows={3}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Short product description"
          className={inputClass(false)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="product-price"
            className="block text-sm font-medium text-zinc-700 dark:text-zinc-200"
          >
            Price
          </label>
          <input
            id="product-price"
            type="number"
            step="0.01"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            aria-invalid={isPriceInvalid}
            placeholder="e.g., 1299.99"
            className={inputClass(isPriceInvalid)}
          />
        </div>

        <div>
          <label
            htmlFor="product-stock"
            className="block text-sm font-medium text-zinc-700 dark:text-zinc-200"
          >
            Stock (optional)
          </label>
          <input
            id="product-stock"
            type="number"
            value={stock}
            onChange={(event) => setStock(event.target.value)}
            aria-invalid={isStockInvalid}
            placeholder="e.g., 100"
            className={inputClass(isStockInvalid)}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="product-category"
          className="block text-sm font-medium text-zinc-700 dark:text-zinc-200"
        >
          Category
        </label>
        <input
          id="product-category"
          type="text"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          aria-invalid={isCategoryInvalid}
          placeholder="e.g., Electronics"
          className={inputClass(isCategoryInvalid)}
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          id="product-active"
          type="checkbox"
          checked={isActive}
          onChange={(event) => setIsActive(event.target.checked)}
          className="h-4 w-4 rounded border-zinc-300 text-brand focus:ring-2 focus:ring-brand/30 dark:border-zinc-700"
        />
        <label
          htmlFor="product-active"
          className="text-sm font-medium text-zinc-700 dark:text-zinc-200"
        >
          Active
        </label>
      </div>

      <Button type="submit" variant="primary" disabled={submitting}>
        {submitting ? "Submitting..." : submitLabel}
      </Button>
    </form>
  );
}
