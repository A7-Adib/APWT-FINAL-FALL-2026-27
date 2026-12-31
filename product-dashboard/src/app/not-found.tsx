import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
        404 - Page Not Found
      </h1>
      <p className="mt-3 text-zinc-600 dark:text-zinc-400">
        The requested page or product could not be found.
      </p>
      <Link
        href="/products"
        className="mt-6 inline-block text-sm font-semibold text-brand hover:text-brand-dark hover:underline dark:text-blue-400"
      >
        Back to products
      </Link>
    </main>
  );
}
