"use client";

import Link from "next/link";
import { PRODUCTS, type Product, type ProductSpec } from "@/data/products";

export { PRODUCTS, type Product, type ProductSpec };

interface ProductCardProps {
  product: Product;
  onEnquire?: (enquiryName: string) => void;
  href?: string;
}

export default function ProductCard({
  product,
  onEnquire,
  href,
}: ProductCardProps) {
  const cardBody = (
    <>
      {/* Arched Capsule / Stadium Shape Photo Container */}
      <div className="wz-pcard-arch">
        <img
          alt={product.title}
          className="wz-pcard-img"
          src={product.image}
        />
        {/* Gentle ambient dark gradient at base of arch */}
        <div className="wz-pcard-scrim" />

        {/* Top Pill Badge */}
        <div className="wz-pcard-badge-wrap">
          <span className="wz-pcard-badge">{product.badgeLeft}</span>
        </div>
      </div>

      {/* Product Details */}
      <div className="wz-pcard-meta">
        <h3 className="wz-pcard-title">{product.title}</h3>
        <span className="wz-pcard-sub">{product.subtitle}</span>
        <span className="wz-pcard-price">{product.price}</span>
      </div>
    </>
  );

  if (href && !onEnquire) {
    return (
      <Link href={href} className="wz-pcard">
        {cardBody}
      </Link>
    );
  }

  return (
    <article
      className="wz-pcard"
      onClick={() => onEnquire?.(product.enquiryName)}
    >
      {cardBody}
    </article>
  );
}
