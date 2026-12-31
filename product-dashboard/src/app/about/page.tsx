export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
        About
      </h1>
      <p className="mt-4 text-zinc-600 dark:text-zinc-400">
        Product Inventory Dashboard is a Next.js App Router application built
        across the Practical Next.js Lab Series to manage product listings,
        categories, pricing, and stock levels.
      </p>

      <div className="mt-6 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">Student Name</p>
        <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Adib
        </p>

        <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">
          Student ID
        </p>
        <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          23-51311-1
        </p>
      </div>
    </main>
  );
}
