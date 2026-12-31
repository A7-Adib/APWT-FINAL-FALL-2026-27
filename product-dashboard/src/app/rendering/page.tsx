import Link from "next/link";

const RENDERING_MODES = [
  {
    href: "/rendering/csr",
    title: "CSR — Client-Side Rendering",
    description:
      "Browser fetches product data from the API after the page loads.",
  },
  {
    href: "/rendering/ssr",
    title: "SSR — Server-Side Rendering",
    description:
      "Server fetches fresh product data on every incoming request.",
  },
  {
    href: "/rendering/ssg",
    title: "SSG — Static Site Generation",
    description:
      "Server fetches product data at build time and serves cached HTML.",
  },
];

export default function RenderingPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
        Rendering Strategies
      </h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        Compare how the same product list from port 4000 is rendered using CSR,
        SSR, and SSG in production mode.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {RENDERING_MODES.map((mode) => (
          <Link
            key={mode.href}
            href={mode.href}
            className="flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-5 shadow-sm transition-shadow hover:border-brand hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-blue-400"
          >
            <div>
              <h2 className="text-base font-semibold text-brand dark:text-blue-400">
                {mode.title}
              </h2>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
                {mode.description}
              </p>
            </div>
            <span className="mt-4 text-xs font-semibold text-zinc-700 dark:text-zinc-200">
              Open demo
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}
