import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import {
  ShoppingBag,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  // Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  // Login Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(
      localStorage.getItem("shoporaUser") || "null"
    );

    // Check Account
    if (!savedUser) {
      setError("Account not found! Please create an account first.");
      return;
    }

    // Check Email and Password
    if (
      savedUser.email !== formData.email ||
      savedUser.password !== formData.password
    ) {
      setError("Invalid email or password!");
      return;
    }

    // Login Successful
    localStorage.setItem("shoporaLogin", "true");

    // Redirect after Login
    const redirectTo =
      location.state?.action === "checkout"
        ? "/checkout"
        : location.state?.from || "/";

    navigate(redirectTo, { replace: true });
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
            Welcome Back!
          </h1>

          <p className="text-green-100 mt-5 leading-7">
            Login to your Shopora account and enjoy
            a smooth and amazing shopping experience.
          </p>

          <div className="mt-10 space-y-5">

            <div className="flex items-center gap-3">
              <ShieldCheck className="text-[#F5A623]" size={24} />
              <span className="text-green-50">
                Safe and secure shopping
              </span>
            </div>

            <div className="flex items-center gap-3">
              <ShoppingBag className="text-[#F5A623]" size={24} />
              <span className="text-green-50">
                Explore amazing products
              </span>
            </div>

          </div>

          <p className="text-sm text-green-200 mt-16">
            SHOP SMART, LIVE BETTER.
          </p>

        </div>

        {/* Right Section */}
        <div className="p-8 md:p-12 flex flex-col justify-center">

          <div className="mb-8">
            <h2 className="text-3xl font-extrabold text-[#053C1F]">
              Login
            </h2>

            <p className="text-gray-500 mt-2">
              Enter your details to access your account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={20}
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

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  className="w-full border border-gray-200 rounded-xl py-3.5 pl-12 pr-12 outline-none focus:border-[#053C1F] focus:ring-2 focus:ring-green-100 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#053C1F]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-xl">
                {error}
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-[#053C1F] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#032D17] transition shadow-md"
            >
              Login Now
              <ArrowRight size={20} />
            </button>

          </form>

          {/* Signup Link */}
          <p className="text-center text-gray-500 mt-8">
            Don't have an account?

            <Link
              to="/signup"
              className="text-[#053C1F] font-bold ml-2 hover:text-[#F5A623] transition"
            >
              Create Account
            </Link>
          </p>

          {/* Home Link */}
          <Link
            to="/"
            className="text-center text-sm text-gray-400 mt-5 hover:text-[#053C1F] transition"
          >
            Back to Home
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Login;