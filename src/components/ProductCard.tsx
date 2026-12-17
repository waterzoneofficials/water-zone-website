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
      {/* Top Product Image Area */}
      <div className="wz-pcard-arch">
        <img
          alt={product.title}
          className="wz-pcard-img"
          src={product.image}
        />
      </div>

      {/* Overlapping Rounded White Content Sheet + Floating Icon Medallion */}
      <div className="wz-pcard-meta">
        <div className="wz-pcard-medallion" aria-hidden="true">
          <span className="wz-pcard-medallion-inner">
            <span className="material-symbols-outlined wz-pcard-medallion-ic">
              {product.icon}
            </span>
          </span>
        </div>

        <h3 className="wz-pcard-title">{product.title}</h3>

        <div className="wz-pcard-sub-row">
          <span className="wz-pcard-meta-author">
            By <strong className="font-semibold text-[#0f172a]">{product.subtitle}</strong>
          </span>
          <span className="wz-pcard-meta-spec">
            <span className="material-symbols-outlined wz-ic-14" aria-hidden="true">
              speed
            </span>
            <span>{product.specs[0]?.value ?? product.badgeRight}</span>
          </span>
        </div>

        <p className="wz-pcard-desc">{product.description}</p>

        <div className="wz-pcard-foot">
          <span className="wz-pcard-tag-pill">
            <span className="wz-pcard-tag-dot" aria-hidden="true" />
            <span>{product.badgeLeft}</span>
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
