import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Heart,
  ShoppingCart,
  Star,
  Eye,
  Check,
} from "lucide-react";

import { useShop } from "../context/ShopContext";

function ProductCard({ product }) {
  const [added, setAdded] = useState(false);

  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
  } = useShop();

  // Check product
  if (!product) return null;

  const {
    id,
    name,
    title,
    category,
    price,
    oldPrice,
    rating,
    image,
    badge,
  } = product;

  const productName = name || title || "Product";
  const wishlist = isInWishlist(id);

  // Calculate discount
  const discount =
    oldPrice && oldPrice > price
      ? Math.round(((oldPrice - price) / oldPrice) * 100)
      : 0;

  // Add to Cart
  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  // Wishlist
  const handleWishlist = () => {
    toggleWishlist(product);
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* Product Image */}
      <div className="relative flex h-64 items-center justify-center overflow-hidden bg-gray-50 p-5">

        <Link
          to={`/product/${id}`}
          className="flex h-full w-full items-center justify-center"
        >
          <img
            src={image}
            alt={productName}
            loading="lazy"
            className="h-full w-full object-contain transition duration-500 group-hover:scale-110"
          />
        </Link>

        {/* Discount Badge */}
        {discount > 0 && (
          <span className="absolute left-4 top-4 rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white">
            {discount}% OFF
          </span>
        )}

        {/* Custom Badge */}
        {!discount && badge && (
          <span className="absolute left-4 top-4 rounded-full bg-[#F5A623] px-3 py-1 text-xs font-bold text-[#032D17]">
            {badge}
          </span>
        )}

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          aria-label="Toggle wishlist"
          className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110 ${
            wishlist
              ? "text-red-500"
              : "text-gray-500 hover:text-red-500"
          }`}
        >
          <Heart
            size={19}
            fill={wishlist ? "currentColor" : "none"}
          />
        </button>

        {/* View Product */}
        <Link
          to={`/product/${id}`}
          aria-label="View product"
          className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-white text-[#053C1F] opacity-0 shadow-md transition duration-300 hover:bg-[#053C1F] hover:text-white group-hover:translate-y-0 group-hover:opacity-100"
        >
          <Eye size={19} />
        </Link>
      </div>

      {/* Product Information */}
      <div className="p-5">

        {/* Category */}
        <p className="text-xs font-semibold uppercase tracking-wider text-[#053C1F]">
          {category}
        </p>

        {/* Product Name */}
        <Link to={`/product/${id}`}>
          <h3 className="mt-2 line-clamp-2 min-h-12 font-semibold text-gray-800 transition hover:text-[#053C1F]">
            {productName}
          </h3>
        </Link>

        {/* Rating */}
        <div className="mt-3 flex items-center gap-2">
          <div className="flex items-center gap-1 text-[#F5A623]">
            <Star size={15} fill="currentColor" />
            <span className="text-sm font-semibold text-gray-700">
              {rating || "New"}
            </span>
          </div>

          <span className="text-xs text-gray-400">
            ({product.reviews || 0} Reviews)
          </span>
        </div>

        {/* Price */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xl font-bold text-[#053C1F]">
            ₹{Number(price).toLocaleString("en-IN")}
          </span>

          {oldPrice && (
            <span className="text-sm text-gray-400 line-through">
              ₹{Number(oldPrice).toLocaleString("en-IN")}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
            added
              ? "bg-green-600 text-white"
              : "bg-[#053C1F] text-white hover:bg-[#032D17]"
          } disabled:cursor-not-allowed disabled:bg-gray-300`}
        >
          {added ? (
            <>
              <Check size={18} />
              Added to Cart
            </>
          ) : (
            <>
              <ShoppingCart size={18} />
              {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
