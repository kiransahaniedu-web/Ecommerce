
import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

import {
  ShoppingCart,
  Heart,
  Star,
  Truck,
  ShieldCheck,
  RefreshCcw,
  Minus,
  Plus,
  ArrowLeft,
  Check,
} from "lucide-react";

import products from "../data/products";
import { useShop } from "../context/ShopContext";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
  } = useShop();

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  // Find Product
  const product = products.find(
    (item) => item.id === Number(id)
  );

  // Product Not Found
  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <h1 className="text-4xl font-bold text-[#053C1F]">
          404
        </h1>

        <p className="text-gray-500 mt-3">
          Product not found!
        </p>

        <Link
          to="/shop"
          className="mt-6 bg-[#053C1F] text-white px-6 py-3 rounded-xl"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  // Login Check
  const isLoggedIn = () => {
    return Boolean(localStorage.getItem("shoporaLogin"));
  };

  // Buy Now
  const handleBuyNow = () => {
    if (!isLoggedIn()) {
      navigate("/login", {
        state: {
          from: `/product/${id}`,
          action: "checkout",
        },
      });

      return;
    }

    addToCart(product, quantity);
    navigate("/checkout");
  };

  // Add To Cart
  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  // Wishlist
  const handleWishlist = () => {
    if (!isLoggedIn()) {
      navigate("/login", {
        state: {
          from: `/product/${id}`,
        },
      });

      return;
    }

    toggleWishlist(product);
  };

  const wishlisted = isInWishlist(product.id);

  const discount = product.oldPrice
    ? Math.round(
        ((product.oldPrice - product.price) /
          product.oldPrice) *
          100
      )
    : 0;

  return (
    <div className="bg-[#F8FAF8] min-h-screen py-10 px-4 sm:px-6 lg:px-8">

      <div className="max-w-7xl mx-auto">

        {/* Back Button */}
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-[#053C1F] font-semibold mb-8 hover:text-[#F5A623] transition"
        >
          <ArrowLeft size={20} />
          Back to Shop
        </Link>

        {/* Product Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 bg-white rounded-3xl p-5 sm:p-8 lg:p-10 shadow-sm">

          {/* Product Image */}
          <div className="relative bg-[#F8FAF8] rounded-2xl flex items-center justify-center p-6 min-h-[350px;]">

            {product.badge && (
              <span className="absolute top-5 left-5 bg-[#F5A623] text-[#032D17] px-4 py-2 rounded-full text-sm font-bold">
                {product.badge}
              </span>
            )}

            {discount > 0 && (
              <span className="absolute top-5 right-5 bg-red-500 text-white px-3 py-2 rounded-full text-sm font-bold">
                {discount}% OFF
              </span>
            )}

            <img
              src={product.image}
              alt={product.name}
              className="w-full max-w-[450px;] h-[350px;] object-contain hover:scale-105 transition duration-500"
            />

          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">

            <p className="text-[#F5A623] font-bold uppercase tracking-wider text-sm mb-3">
              {product.category}
            </p>

            <h1 className="text-3xl md:text-4xl font-extrabold text-[#053C1F] leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-5">

              <div className="flex text-[#F5A623]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={18}
                    fill={
                      star <= Math.round(product.rating || 0)
                        ? "currentColor"
                        : "none"
                    }
                  />
                ))}
              </div>

              <span className="text-gray-600 text-sm">
                {product.rating || 0} ({product.reviews || 0} reviews)
              </span>

            </div>

            {/* Price */}
            <div className="flex items-center gap-4 mt-6">

              <span className="text-3xl font-extrabold text-[#053C1F]">
                ₹{product.price}
              </span>

              {product.oldPrice && (
                <span className="text-xl text-gray-400 line-through">
                  ₹{product.oldPrice}
                </span>
              )}

            </div>

            {discount > 0 && (
              <p className="text-green-600 font-semibold mt-2">
                You save ₹{product.oldPrice - product.price}
              </p>
            )}

            {/* Description */}
            <div className="mt-7">
              <h2 className="text-lg font-bold text-gray-800 mb-2">
                Product Description
              </h2>

              <p className="text-gray-600 leading-7">
                {product.description ||
                  "This is a premium quality product from Shopora. Enjoy great quality and an amazing shopping experience."}
              </p>
            </div>

            {/* Stock */}
            <div className="mt-5">
              {product.stock > 0 ? (
                <p className="text-green-600 font-semibold flex items-center gap-2">
                  <Check size={18} />
                  In Stock ({product.stock} available)
                </p>
              ) : (
                <p className="text-red-500 font-semibold">
                  Out of Stock
                </p>
              )}
            </div>

            {/* Quantity */}
            <div className="mt-7">
              <p className="font-bold text-gray-800 mb-3">
                Quantity
              </p>

              <div className="flex items-center border border-gray-200 rounded-xl w-fit overflow-hidden">

                <button
                  onClick={() =>
                    setQuantity((prev) => Math.max(1, prev - 1))
                  }
                  disabled={quantity <= 1}
                  className="p-3 hover:bg-gray-100 disabled:opacity-40"
                >
                  <Minus size={18} />
                </button>

                <span className="px-5 font-bold">
                  {quantity}
                </span>

                <button
                  onClick={() =>
                    setQuantity((prev) =>
                      Math.min(product.stock || 1, prev + 1)
                    )
                  }
                  disabled={quantity >= (product.stock || 1)}
                  className="p-3 hover:bg-gray-100 disabled:opacity-40"
                >
                  <Plus size={18} />
                </button>

              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">

              <button
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="flex-1 flex items-center justify-center gap-2 bg-[#053C1F] text-white py-4 rounded-xl font-bold hover:bg-[#032D17] transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {added ? (
                  <>
                    <Check size={20} />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingCart size={20} />
                    Add to Cart
                  </>
                )}
              </button>

              <button
                onClick={handleBuyNow}
                disabled={product.stock <= 0}
                className="flex-1 bg-[#F5A623] text-[#032D17] py-4 rounded-xl font-bold hover:bg-orange-500 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Buy Now
              </button>

            </div>

            {/* Wishlist */}
            <button
              onClick={handleWishlist}
              className={`mt-4 flex items-center justify-center gap-2 border py-3 rounded-xl font-semibold transition ${
                wishlisted
                  ? "border-red-200 bg-red-50 text-red-500"
                  : "border-gray-200 text-gray-700 hover:border-red-300 hover:text-red-500"
              }`}
            >
              <Heart
                size={20}
                fill={wishlisted ? "currentColor" : "none"}
              />

              {wishlisted
                ? "Remove from Wishlist"
                : "Add to Wishlist"}
            </button>

            {/* Services */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-9 pt-7 border-t border-gray-100">

              <div className="flex items-center gap-3">
                <Truck className="text-[#053C1F]" size={25} />
                <div>
                  <p className="text-sm font-bold text-gray-800">
                    Fast Delivery
                  </p>
                  <p className="text-xs text-gray-500">
                    Across India
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <ShieldCheck className="text-[#053C1F]" size={25} />
                <div>
                  <p className="text-sm font-bold text-gray-800">
                    Secure Shopping
                  </p>
                  <p className="text-xs text-gray-500">
                    Safe Experience
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <RefreshCcw className="text-[#053C1F]" size={25} />
                <div>
                  <p className="text-sm font-bold text-gray-800">
                    Easy Returns
                  </p>
                  <p className="text-xs text-gray-500">
                    As per policy
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default ProductDetails;
