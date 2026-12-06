
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  ShoppingBag,
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

function Signup() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  // Signup Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Password Check
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters!");
      return;
    }

    // Confirm Password Check
    if (formData.password !== formData.confirmPassword) {
      setError("Password and Confirm Password do not match!");
      return;
    }

    // Phone Check
    if (!/^[0-9]{10}$/.test(formData.phone)) {
      setError("Please enter a valid 10-digit mobile number!");
      return;
    }

    // Existing Account Check
    const existingUser = JSON.parse(
      localStorage.getItem("shoporaUser") || "null"
    );

    if (
      existingUser &&
      existingUser.email.toLowerCase() === formData.email.trim().toLowerCase()
    ) {
      setError("This email is already registered. Please login.");
      return;
    }

    // Save User
    const newUser = {
      fullname: formData.fullname.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone,
      password: formData.password,
    };

    localStorage.setItem(
      "shoporaUser",
      JSON.stringify(newUser)
    );

    // Signup Success
    setSuccess("Account created successfully!");

    setTimeout(() => {
      navigate("/login", { replace: true });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F8FAF8] flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

        {/* Left Section */}
        <div className="bg-[#053C1F] text-white p-8 md:p-12 flex flex-col justify-center">

          <Link to="/" className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 bg-[#F5A623] rounded-xl flex items-center justify-center">
              <ShoppingBag size={27} className="text-[#032D17]" />
            </div>

            <span className="text-2xl font-extrabold">
              Shopora
            </span>
          </Link>

          <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">
            Create Your Account
          </h1>

          <p className="text-green-100 mt-5 leading-7">
            Join Shopora today and discover amazing products,
            exciting offers and a better shopping experience.
          </p>

          <div className="mt-10 space-y-5">

            <div className="flex items-center gap-3">
              <ShieldCheck className="text-[#F5A623]" size={24} />
              <span className="text-green-50">
                Safe Shopping Experience
              </span>
            </div>

            <div className="flex items-center gap-3">
              <ShoppingBag className="text-[#F5A623]" size={24} />
              <span className="text-green-50">
                Amazing Products & Offers
              </span>
            </div>

          </div>

          <p className="text-sm text-green-200 mt-16">
            SHOP SMART, LIVE BETTER.
          </p>

        </div>

        {/* Right Section */}
        <div className="p-8 md:p-12">

          <div className="mb-7">
            <h2 className="text-3xl font-extrabold text-[#053C1F]">
              Sign Up
            </h2>

            <p className="text-gray-500 mt-2">
              Create your Shopora account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>

              <div className="relative">
                <User
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  name="fullname"
                  value={formData.fullname}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full border border-gray-200 rounded-xl py-3.5 pl-12 pr-4 outline-none focus:border-[#053C1F] focus:ring-2 focus:ring-green-100 transition"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full border border-gray-200 rounded-xl py-3.5 pl-12 pr-4 outline-none focus:border-[#053C1F] focus:ring-2 focus:ring-green-100 transition"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Mobile Number
              </label>

              <div className="relative">
                <Phone
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter 10-digit mobile number"
                  pattern="[0-9]{10}"
                  maxLength="10"
                  required
                  className="w-full border border-gray-200 rounded-xl py-3.5 pl-12 pr-4 outline-none focus:border-[#053C1F] focus:ring-2 focus:ring-green-100 transition"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create password"
                  minLength="6"
                  required
                  className="w-full border border-gray-200 rounded-xl py-3.5 pl-12 pr-12 outline-none focus:border-[#053C1F] focus:ring-2 focus:ring-green-100 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#053C1F]"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Confirm Password
              </label>

              <div className="relative">
                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  required
                  className="w-full border border-gray-200 rounded-xl py-3.5 pl-12 pr-12 outline-none focus:border-[#053C1F] focus:ring-2 focus:ring-green-100 transition"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#053C1F]"
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-xl">
                {error}
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 text-sm p-3 rounded-xl">
                {success}
              </div>
            )}

            {/* Signup Button */}
            <button
              type="submit"
              className="w-full bg-[#053C1F] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#032D17] transition shadow-md"
            >
              Create Account
              <ArrowRight size={20} />
            </button>

          </form>

          {/* Login Link */}
          <p className="text-center text-gray-500 mt-7">
            Already have an account?

            <Link
              to="/login"
              className="text-[#053C1F] font-bold ml-2 hover:text-[#F5A623] transition"
            >
              Login
            </Link>
          </p>

          {/* Home Link */}
          <Link
            to="/"
            className="block text-center text-sm text-gray-400 mt-5 hover:text-[#053C1F] transition"
          >
            Back to Home
          </Link>

        </div>

      </div>
    </div>
  );
}

export default Signup;
