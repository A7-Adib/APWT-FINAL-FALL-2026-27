import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>404 - Page Not Found</h1>
      <p>The requested page or product could not be found.</p>
      <Link href="/products">Back to products</Link>
    </main>
  );
}
