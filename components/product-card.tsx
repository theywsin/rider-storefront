import { DepthSurface } from "./depth-surface";
import Image from "next/image";
import type { Product } from "../data/storefront";

const formatPrice = new Intl.NumberFormat("fa-IR");

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card" data-featured={product.featured || undefined}>
      <DepthSurface className="product-image" kind="product">
        <Image src={product.image} alt="" fill sizes="(max-width: 640px) 45vw, (max-width: 1023px) 29vw, 285px" />
      </DepthSurface>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p>{product.detail}</p>
      </div>
      <div className="product-meta">
        <p className="product-price"><b>{formatPrice.format(product.price)}</b> تومان</p>
        <span className="stock-badge" data-stock={product.available}>{product.available ? "موجود" : "ناموجود"}</span>
      </div>
    </article>
  );
}
