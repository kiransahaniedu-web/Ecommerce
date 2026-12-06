import { useState } from "react";
import { useNavigate, Link, Navigate } from "react-router-dom";

import {
  MapPin,
  User,
  Phone,
  Mail,
  CreditCard,
  Truck,
  ShieldCheck,
  ShoppingBag,
  CheckCircle,
  ArrowLeft,
} from "lucide-react";

import { useShop } from "../context/ShopContext";

function Checkout() {
  const navigate = useNavigate();

  const {
    cartItems,
    cartTotal,
    cartCount,
    removeFromCart,
  } = useShop();

  const isLoggedIn = localStorage.getItem("shoporaLogin");

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  // Login Protection
  if (!isLoggedIn) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: "/checkout" }}
      />
    );
  }

  // Empty Cart
  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="min-h-[65vh] flex flex-col items-center justify-center px-4 text-center">

        <ShoppingBag size={65} className="text-gray-300 mb-5" />

        <h2 className="text-2xl font-bold text-[#053C1F]">
          Your Cart is Empty!
        </h2>

        <p className="text-gray-500 mt-2">
          Add some products before proceeding to checkout.
        </p>

        <Link
          to="/shop"
          className="mt-6 bg-[#053C1F] text-white px-7 py-3 rounded-xl font-semibold hover:bg-[#032D17]"
        >
          Continue Shopping
        </Link>

      </div>
    );
  }

  // Price Calculation
  const deliveryCharge = cartTotal >= 999 ? 0 : 49;
  const totalAmount = cartTotal + deliveryCharge;

  // Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Place Order
  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (!isLoggedIn) {
      navigate("/login");
      return;
    }

    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const newOrderId = "SHOP" + Date.now();

    const newOrder = {
      orderId: newOrderId,
      customer: formData,
      products: cartItems,
      subtotal: cartTotal,
      deliveryCharge,
      totalAmount,
      paymentMethod,
      status: "Order Placed",
      orderDate: new Date().toLocaleString(),
    };

    // Save Order
    const existingOrders = JSON.parse(
      localStorage.getItem("shoporaOrders") || "[]"
    );

    existingOrders.push(newOrder);

    localStorage.setItem(
      "shoporaOrders",
      JSON.stringify(existingOrders)
    );

    // Clear Cart
    cartItems.forEach((item) => {
      removeFromCart(item.id);
    });

    setOrderId(newOrderId);
    setOrderPlaced(true);
  };

  // Order Success
  if (orderPlaced) {
    return (
      <div className="min-h-[75vh] bg-[#F8FAF8] flex items-center justify-center px-4 py-12">

        <div className="bg-white max-w-lg w-full rounded-3xl p-8 md:p-12 text-center shadow-lg">

          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={45} />
          </div>

          <h1 className="text-3xl font-extrabold text-[#053C1F]">
            Order Successful!
          </h1>

          <p className="text-gray-500 mt-4 leading-7">
            Thank you for shopping with Shopora.
            Your order has been placed successfully.
          </p>

          <div className="bg-[#F8FAF8] rounded-xl p-5 mt-7">
            <p className="text-sm text-gray-500">
              Your Order ID
            </p>

            <h2 className="text-xl font-bold text-[#053C1F] mt-2 break-all">
              {orderId}
            </h2>

            <p className="text-sm text-gray-500 mt-4">
              Total Amount
            </p>

            <h2 className="text-2xl font-bold text-[#053C1F] mt-1">
              ₹{totalAmount}
            </h2>
          </div>

          <button
            onClick={() => navigate("/shop")}
            className="w-full mt-7 bg-[#053C1F] text-white py-4 rounded-xl font-bold hover:bg-[#032D17] transition"
          >
            Continue Shopping
          </button>

          <Link
            to="/"
            className="inline-block mt-5 text-[#053C1F] font-semibold hover:text-[#F5A623]"
          >
            Back to Home
          </Link>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAF8] py-12 px-4 sm:px-6 lg:px-8">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-10">

          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-[#053C1F] font-semibold mb-5 hover:text-[#F5A623]"
          >
            <ArrowLeft size={18} />
            Back to Cart
          </Link>

          <h1 className="text-3xl md:text-4xl font-extrabold text-[#053C1F]">
            Checkout
          </h1>

          <p className="text-gray-500 mt-2">
            Complete your details to place your order.
          </p>

        </div>

        <form onSubmit={handlePlaceOrder}>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Left Section */}
            <div className="lg:col-span-2 space-y-7">

              {/* Delivery Details */}
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm">

                <div className="flex items-center gap-3 mb-7">
                  <div className="w-11 h-11 rounded-xl bg-green-100 text-[#053C1F] flex items-center justify-center">
                    <MapPin size={23} />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-[#053C1F]">
                      Delivery Information
                    </h2>

                    <p className="text-sm text-gray-500">
                      Enter your delivery details
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                  {/* Full Name */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name
                    </label>

                    <div className="relative">
                      <User className="absolute left-3 top-3.5 text-gray-400" size={19} />

                      <input
                        type="text"
                        name="fullname"
                        value={formData.fullname}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                        className="w-full border border-gray-200 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-[#053C1F]"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address
                    </label>

                    <div className="relative">
                      <Mail className="absolute left-3 top-3.5 text-gray-400" size={19} />

                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                        className="w-full border border-gray-200 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-[#053C1F]"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number
                    </label>

                    <div className="relative">
                      <Phone className="absolute left-3 top-3.5 text-gray-400" size={19} />

                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter phone number"
                        pattern="[0-9]{10}"
                        maxLength="10"
                        required
                        className="w-full border border-gray-200 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-[#053C1F]"
                      />
                    </div>
                  </div>

                  {/* Pincode */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Pincode
                    </label>

                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleChange}
                      placeholder="Enter pincode"
                      pattern="[0-9]{6}"
                      maxLength="6"
                      required
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#053C1F]"
                    />
                  </div>

                  {/* Address */}
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Address
                    </label>

                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="House number, street, area..."
                      rows="3"
                      required
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#053C1F] resize-none"
                    />
                  </div>

                  {/* City */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      City
                    </label>

                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="Enter city"
                      required
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#053C1F]"
                    />
                  </div>

                  {/* State */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      State
                    </label>

                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      placeholder="Enter state"
                      required
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#053C1F]"
                    />
                  </div>

                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm">

                <div className="flex items-center gap-3 mb-7">
                  <div className="w-11 h-11 rounded-xl bg-green-100 text-[#053C1F] flex items-center justify-center">
                    <CreditCard size={23} />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-[#053C1F]">
                      Payment Method
                    </h2>

                    <p className="text-sm text-gray-500">
                      Select your payment option
                    </p>
                  </div>
                </div>

                <div className="space-y-4">

                  {/* COD */}
                  <label className={`flex items-center gap-4 border rounded-xl p-5 cursor-pointer transition ${
                    paymentMethod === "COD"
                      ? "border-[#053C1F] bg-green-50"
                      : "border-gray-200 hover:border-[#053C1F]"
                  }`}>
                    <input
                      type="radio"
                      name="payment"
                      value="COD"
                      checked={paymentMethod === "COD"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="accent-[#053C1F] w-5 h-5"
                    />

                    <Truck className="text-[#053C1F]" size={25} />

                    <div>
                      <h3 className="font-bold text-gray-800">
                        Cash on Delivery
                      </h3>

                      <p className="text-sm text-gray-500">
                        Pay when your order arrives
                      </p>
                    </div>
                  </label>

                  {/* UPI Demo */}
                  <label className={`flex items-center gap-4 border rounded-xl p-5 cursor-pointer transition ${
                    paymentMethod === "UPI"
                      ? "border-[#053C1F] bg-green-50"
                      : "border-gray-200 hover:border-[#053C1F]"
                  }`}>
                    <input
                      type="radio"
                      name="payment"
                      value="UPI"
                      checked={paymentMethod === "UPI"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="accent-[#053C1F] w-5 h-5"
                    />

                    <CreditCard className="text-[#053C1F]" size={25} />

                    <div>
                      <h3 className="font-bold text-gray-800">
                        UPI Payment
                      </h3>

                      <p className="text-sm text-gray-500">
                        Demo option - payment gateway not connected
                      </p>
                    </div>
                  </label>

                </div>

              </div>

            </div>

            {/* Right Section - Order Summary */}
            <div className="lg:col-span-1">

              <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">

                <h2 className="text-xl font-bold text-[#053C1F] mb-6">
                  Order Summary
                </h2>

                {/* Products */}
                <div className="space-y-5 max-h-[350px;] overflow-y-auto pr-2">

                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4"
                    >

                      <div className="w-16 h-16 bg-[#F8FAF8] rounded-xl flex items-center justify-center shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-contain p-2"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-800 text-sm line-clamp-2">
                          {item.name}
                        </h3>

                        <p className="text-gray-500 text-xs mt-1">
                          Qty: {item.quantity}
                        </p>

                        <p className="font-bold text-[#053C1F] mt-1">
                          ₹{item.price * item.quantity}
                        </p>
                      </div>

                    </div>
                  ))}

                </div>

                <div className="border-t border-gray-100 my-6" />

                {/* Price Details */}
                <div className="space-y-4 text-sm">

                  <div className="flex justify-between">
                    <span className="text-gray-500">
                      Total Items
                    </span>

                    <span className="font-semibold">
                      {cartCount}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">
                      Subtotal
                    </span>

                    <span className="font-semibold">
                      ₹{cartTotal}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">
                      Delivery Charge
                    </span>

                    <span className="font-semibold text-green-600">
                      {deliveryCharge === 0
                        ? "FREE"
                        : `₹${deliveryCharge}`}
                    </span>
                  </div>

                </div>

                <div className="border-t border-gray-100 my-6" />

                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-800">
                    Total Amount
                  </span>

                  <span className="text-2xl font-extrabold text-[#053C1F]">
                    ₹{totalAmount}
                  </span>
                </div>

                {/* Place Order */}
                <button
                  type="submit"
                  className="w-full mt-7 bg-[#053C1F] text-white py-4 rounded-xl font-bold text-base hover:bg-[#032D17] transition shadow-md"
                >
                  Place Order - ₹{totalAmount}
                </button>

                {/* Security */}
                <div className="flex items-center justify-center gap-2 mt-5 text-xs text-gray-500">
                  <ShieldCheck size={17} className="text-green-600" />
                  Secure Checkout
                </div>

                <p className="text-xs text-center text-gray-400 mt-4 leading-5">
                  By placing your order, you agree to our Terms & Conditions.
                </p>

                <Link
                  to="/terms"
                  className="block text-center text-xs text-[#053C1F] font-semibold mt-2 hover:text-[#F5A623]"
                >
                  Read Terms & Conditions
                </Link>

              </div>

            </div>

          </div>

        </form>

      </div>
    </div>
  );
}

export default Checkout;
