
import { Link } from "react-router-dom";

import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  ShieldCheck,
  Truck,
  ShoppingBag,
} from "lucide-react";

import { useShop } from "../context/ShopContext";

function Cart() {
  const {
    cartItems,
    cartTotal,
    cartCount,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useShop();

  const deliveryCharge = cartTotal >= 999 || cartTotal === 0 ? 0 : 49;
  const finalTotal = cartTotal + deliveryCharge;

  return (
    <div className="min-h-screen bg-[#F8FAF8] px-4 py-10">

      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-8">
          <p className="font-semibold text-[#F5A623]">
            YOUR SHOPPING BAG
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-[#053C1F] md:text-4xl">
            Shopping Cart
          </h1>

          <p className="mt-2 text-gray-500">
            You have {cartCount} items in your cart.
          </p>
        </div>

        {cartItems.length === 0 ? (

          /* Empty Cart */
          <div className="rounded-2xl bg-white px-5 py-16 text-center shadow-sm">

            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-50">
              <ShoppingCart size={45} className="text-[#053C1F]" />
            </div>

            <h2 className="mt-6 text-2xl font-bold text-[#053C1F]">
              Your Cart is Empty!
            </h2>

            <p className="mt-3 text-gray-500">
              Looks like you haven't added anything to your cart yet.
            </p>

            <Link
              to="/shop"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#053C1F] px-7 py-3 font-semibold text-white transition hover:bg-[#F5A623] hover:text-black"
            >
              <ShoppingBag size={19} />
              Start Shopping
            </Link>

          </div>

        ) : (

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

            {/* Cart Products */}
            <div className="space-y-5 lg:col-span-2">

              <div className="rounded-xl bg-white p-5 shadow-sm">

                <div className="mb-5 flex items-center justify-between border-b pb-4">
                  <h2 className="text-xl font-bold text-[#053C1F]">
                    Cart Items ({cartCount})
                  </h2>

                  <span className="text-sm text-gray-500">
                    Price
                  </span>
                </div>

                {cartItems.map((item) => (

                  <div
                    key={item.id}
                    className="flex flex-col gap-5 border-b py-6 last:border-b-0 sm:flex-row"
                  >

                    {/* Product Image */}
                    <Link
                      to={`/product/${item.id}`}
                      className="flex h-36 w-full items-center justify-center rounded-lg bg-[#F8FAF8] sm:w-36 sm:shrink-0"
                    >
                      <img
                        src={item.image}
                        alt={item.name || item.title}
                        className="h-full w-full object-contain p-3"
                      />
                    </Link>

                    {/* Product Details */}
                    <div className="flex flex-1 flex-col justify-between">

                      <div>
                        <p className="text-xs font-semibold uppercase text-gray-400">
                          {item.category || "General"}
                        </p>

                        <Link to={`/product/${item.id}`}>
                          <h3 className="mt-2 font-bold text-gray-800 hover:text-[#053C1F]">
                            {item.name || item.title}
                          </h3>
                        </Link>

                        <p className="mt-2 text-xl font-extrabold text-[#053C1F]">
                          ₹{Number(item.price).toLocaleString("en-IN")}
                        </p>
                      </div>

                      {/* Quantity and Remove */}
                      <div className="mt-5 flex flex-wrap items-center gap-5">

                        <div className="flex items-center overflow-hidden rounded-lg border border-gray-200">

                          <button
                            onClick={() => decreaseQuantity(item.id)}
                            disabled={item.quantity <= 1}
                            className="px-3 py-2 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={16} />
                          </button>

                          <span className="min-w-10 text-center font-bold">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() => increaseQuantity(item.id)}
                            className="px-3 py-2 transition hover:bg-gray-100"
                            aria-label="Increase quantity"
                          >
                            <Plus size={16} />
                          </button>

                        </div>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="flex items-center gap-2 text-sm font-semibold text-red-500 transition hover:text-red-700"
                        >
                          <Trash2 size={17} />
                          Remove
                        </button>

                      </div>

                    </div>

                    {/* Item Total */}
                    <div className="sm:text-right">
                      <p className="text-xs text-gray-400">
                        Item Total
                      </p>

                      <p className="mt-1 text-lg font-bold text-[#053C1F]">
                        ₹{(
                          Number(item.price) * item.quantity
                        ).toLocaleString("en-IN")}
                      </p>
                    </div>

                  </div>

                ))}

              </div>

              {/* Continue Shopping */}
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 font-semibold text-[#053C1F] hover:text-[#F5A623]"
              >
                <ArrowLeft size={19} />
                Continue Shopping
              </Link>

            </div>

            {/* Order Summary */}
            <div className="rounded-xl bg-white p-6 shadow-sm">

              <h2 className="border-b pb-4 text-xl font-bold text-[#053C1F]">
                Order Summary
              </h2>

              <div className="mt-5 space-y-4">

                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({cartCount} items)</span>
                  <span className="font-semibold text-gray-800">
                    ₹{cartTotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Delivery Charge</span>

                  <span className="font-semibold text-gray-800">
                    {deliveryCharge === 0
                      ? "FREE"
                      : `₹${deliveryCharge}`}
                  </span>
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between text-lg font-extrabold text-[#053C1F]">
                    <span>Total Amount</span>
                    <span>
                      ₹{finalTotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

              </div>

              {/* Free Delivery Message */}
              {cartTotal < 999 && (
                <p className="mt-5 rounded-lg bg-orange-50 p-3 text-sm text-orange-700">
                  Add ₹{(999 - cartTotal).toLocaleString("en-IN")} more
                  to get free delivery!
                </p>
              )}

              {/* Checkout Button */}
              <Link
                to="/checkout"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#F5A623] px-5 py-3 font-bold text-gray-900 transition hover:bg-orange-400"
              >
                Proceed to Checkout
              </Link>

              {/* Secure Shopping */}
              <div className="mt-6 space-y-4 border-t pt-5">

                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <ShieldCheck size={21} className="text-[#053C1F]" />
                  Secure Shopping
                </div>

                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <Truck size={21} className="text-[#053C1F]" />
                  Free Delivery on orders above ₹999
                </div>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>
  );
}

export default Cart;
