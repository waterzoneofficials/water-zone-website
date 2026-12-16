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
      {/* Top Edge-to-Edge Studio Photo */}
      <div className="wz-pcard-arch">
        <img
          alt={product.title}
          className="wz-pcard-img"
          src={product.image}
        />

        {/* Subtle Top-Left Badge Pill */}
        <div className="wz-pcard-badge-wrap">
          <span className="wz-pcard-badge">{product.badgeLeft}</span>
        </div>
      </div>

      {/* Bottom White Card Details (Title + Price Row, Description, Bottom-Right Pill Button) */}
      <div className="wz-pcard-meta">
        <div>
          <div className="wz-pcard-head-row">
            <h3 className="wz-pcard-title">{product.title}</h3>
            <span className="wz-pcard-price">{product.price}</span>
          </div>
          <p className="wz-pcard-desc">{product.description}</p>
        </div>

        <div className="wz-pcard-foot">
          <span className="wz-pcard-sub">{product.subtitle}</span>
          <span className="wz-pcard-buy-btn">
            {onEnquire ? "Enquire" : "View"}
          </span>
        </div>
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
