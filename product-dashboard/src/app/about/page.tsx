export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-3xl font-bold text-zinc-900">About</h1>
      <p className="mt-4 text-zinc-600">
        Product Inventory Dashboard is a Next.js App Router application built
        across the Practical Next.js Lab Series to manage product listings,
        categories, pricing, and stock levels.
      </p>

      <div className="mt-6 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-zinc-500">Student Name</p>
        <p className="text-lg font-semibold text-zinc-900">Adib</p>

        <p className="mt-4 text-sm text-zinc-500">Student ID</p>
        <p className="text-lg font-semibold text-zinc-900">23-51311-1</p>
      </div>
    </main>
  );
}
