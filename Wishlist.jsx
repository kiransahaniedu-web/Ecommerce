
import { Link } from "react-router-dom";

import {
  Heart,
  ShoppingCart,
  Trash2,
  ArrowLeft,
  ShoppingBag,
  Star,
} from "lucide-react";

import { useShop } from "../context/ShopContext";

function Wishlist() {
  const {
    wishlistItems,
    removeFromWishlist,
    addToCart,
  } = useShop();

  return (
    <div className="min-h-screen bg-[#F8FAF8] px-4 py-10">

      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-8">
          <p className="font-semibold text-[#F5A623]">
            YOUR FAVORITES
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-[#053C1F] md:text-4xl">
            My Wishlist
          </h1>

          <p className="mt-2 text-gray-500">
            You have {wishlistItems.length} favorite products.
          </p>
        </div>

        {wishlistItems.length === 0 ? (

          /* Empty Wishlist */
          <div className="rounded-2xl bg-white px-5 py-16 text-center shadow-sm">

            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-red-50">
              <Heart
                size={45}
                className="text-red-400"
              />
            </div>

            <h2 className="mt-6 text-2xl font-bold text-[#053C1F]">
              Your Wishlist is Empty!
            </h2>

            <p className="mt-3 text-gray-500">
              You haven't added any favorite products yet.
            </p>

            <Link
              to="/shop"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#053C1F] px-7 py-3 font-semibold text-white transition hover:bg-[#F5A623] hover:text-black"
            >
              <ShoppingBag size={19} />
              Explore Products
            </Link>

          </div>

        ) : (

          <>
            {/* Wishlist Header */}
            <div className="mb-6 flex items-center justify-between rounded-xl bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-[#053C1F]">
                Saved Products ({wishlistItems.length})
              </h2>

              <Heart
                size={24}
                className="fill-red-500 text-red-500"
              />
            </div>

            {/* Wishlist Products */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

              {wishlistItems.map((product) => (

                <div
                  key={product.id}
                  className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >

                  {/* Product Image */}
                  <div className="relative overflow-hidden bg-[#F8FAF8]">

                    <Link to={`/product/${product.id}`}>
                      <img
                        src={product.image}
                        alt={product.name || product.title}
                        className="h-56 w-full object-contain p-5 transition duration-500 group-hover:scale-110"
                      />
                    </Link>

                    {/* Remove Wishlist */}
                    <button
                      onClick={() => removeFromWishlist(product.id)}
                      aria-label="Remove from wishlist"
                      className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:bg-red-50"
                    >
                      <Heart
                        size={20}
                        className="fill-red-500 text-red-500"
                      />
                    </button>

                  </div>

                  {/* Product Details */}
                  <div className="p-4">

                    <p className="text-xs font-semibold uppercase text-gray-400">
                      {product.category || "General"}
                    </p>

                    <Link to={`/product/${product.id}`}>
                      <h3 className="mt-2 line-clamp-2 min-h-12 font-bold text-gray-800 hover:text-[#053C1F]">
                        {product.name || product.title}
                      </h3>
                    </Link>

                    {/* Rating */}
                    <div className="mt-2 flex items-center gap-1 text-[#F5A623]">
                      <Star
                        size={16}
                        className="fill-[#F5A623]"
                      />

                      <span className="text-sm font-semibold text-gray-700">
                        {product.rating || 4.5}
                      </span>
                    </div>

                    {/* Price */}
                    <div className="mt-3">
                      <span className="text-xl font-extrabold text-[#053C1F]">
                        ₹{Number(product.price || 0).toLocaleString("en-IN")}
                      </span>

                      {product.oldPrice && (
                        <span className="ml-2 text-sm text-gray-400 line-through">
                          ₹{Number(product.oldPrice).toLocaleString("en-IN")}
                        </span>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-4 flex gap-2">

                      <button
                        onClick={() => addToCart(product)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#053C1F] px-3 py-3 text-sm font-bold text-white transition hover:bg-[#F5A623] hover:text-black"
                      >
                        <ShoppingCart size={17} />
                        Add to Cart
                      </button>

                      <button
                        onClick={() => removeFromWishlist(product.id)}
                        aria-label="Delete product"
                        className="rounded-lg border border-red-200 px-3 text-red-500 transition hover:bg-red-50"
                      >
                        <Trash2 size={19} />
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>
          </>
        )}

        {/* Continue Shopping */}
        <div className="mt-8">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 font-semibold text-[#053C1F] transition hover:text-[#F5A623]"
          >
            <ArrowLeft size={19} />
            Continue Shopping
          </Link>
        </div>

      </div>

    </div>
  );
}

export default Wishlist;
