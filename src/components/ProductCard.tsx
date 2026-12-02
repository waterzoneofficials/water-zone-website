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
      <div className="relative w-full aspect-[1/1.55] max-w-[220px] rounded-[110px] overflow-hidden shadow-md group-hover:shadow-2xl transition-all duration-500 bg-slate-100 border-2 border-transparent group-hover:border-[#FF9900]/40">
        <img
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          src={product.image}
        />
        {/* Gentle ambient dark gradient at base of arch */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

        {/* Top Pill Badge */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 whitespace-nowrap">
          <span className="px-2.5 py-0.5 bg-black/60 backdrop-blur-xs text-white text-[10px] font-semibold rounded-full">
            {product.badgeLeft}
          </span>
        </div>
      </div>

      {/* Product Details */}
      <div className="mt-4 flex flex-col items-center text-center px-1">
        <h3 className="text-[18px] font-bold text-slate-900 group-hover:text-primary-blue transition-colors leading-snug">
          {product.title}
        </h3>
        <span className="text-[12px] font-medium text-slate-500 mt-1">
          {product.subtitle}
        </span>
        <span className="text-[13px] font-bold text-[#FF9900] mt-1">
          {product.price}
        </span>
      </div>
    </>
  );

  if (href && !onEnquire) {
    return (
      <Link
        href={href}
        className="group flex flex-col items-center cursor-pointer"
      >
        {cardBody}
      </Link>
    );
  }

  return (
    <article
      className="group flex flex-col items-center cursor-pointer"
      onClick={() => onEnquire?.(product.enquiryName)}
    >
      {cardBody}
    </article>
  );
}
