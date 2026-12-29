import Link from "next/link";
import type { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>{product.name}</h2>
          <p className={styles.category}>{product.category}</p>
        </div>
        <span
          className={`${styles.status} ${
            product.isActive ? styles.active : styles.inactive
          }`}
        >
          {product.isActive ? "Active" : "Inactive"}
        </span>
      </div>

      <p className={styles.description}>
        {product.description ?? "No description"}
      </p>

      <div className={styles.meta}>
        <span>Price: ${Number(product.price).toFixed(2)}</span>
        <span>Stock: {product.stock}</span>
      </div>

      <Link href={`/products/${product.id}`} className={styles.link}>
        View details
      </Link>
    </article>
  );
}
