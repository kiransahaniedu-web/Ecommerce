import { useState } from "react";
import {
  Search,
  ShoppingCart,
  Menu,
  MapPin,
  Heart,
  X,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";

function Header() {
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const { cartCount } = useShop();
  const navigate = useNavigate();

  // Search Function
  const handleSearch = (e) => {
    e.preventDefault();

    navigate(`/shop?search=${encodeURIComponent(search)}`);
    setSearch("");
  };

  return (
    <header className="w-full bg-[#053C1F] text-white shadow-md">

      {/* Main Header */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">

        {/* Logo */}
        <Link to="/" className="shrink-0">
          <h1 className="text-2xl font-extrabold tracking-wide sm:text-3xl">
            Shopora<span className="text-[#F5A623]">.</span>
          </h1>

          <p className="text-[10px] tracking-widest text-gray-200">
            SHOP SMART, LIVE BETTER
          </p>
        </Link>

        {/* Delivery Location */}
        <div className="hidden items-center gap-2 lg:flex">
          <MapPin size={20} />

          <div>
            <p className="text-xs text-gray-300">Deliver to</p>
            <p className="text-sm font-semibold">India</p>
          </div>
        </div>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className="hidden flex-1 overflow-hidden rounded-lg bg-white md:flex"
        >
          <input
            type="text"
            placeholder="Search for products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-3 text-sm text-gray-800 outline-none"
          />

          <button
            type="submit"
            className="bg-[#F5A623] px-5 text-gray-900 transition hover:bg-orange-400"
          >
            <Search size={22} />
          </button>
        </form>

        {/* Account */}
        <Link to="/login" className="hidden sm:block hover:text-[#F5A623]">
          <p className="text-xs text-gray-300">Hello, Sign in</p>
          <p className="text-sm font-bold">Account & Lists</p>
        </Link>

        {/* Orders */}
        <Link to="/orders" className="hidden lg:block hover:text-[#F5A623]">
          <p className="text-xs text-gray-300">Returns</p>
          <p className="text-sm font-bold">& Orders</p>
        </Link>

        {/* Wishlist */}
        <Link
          to="/wishlist"
          className="hidden items-center gap-1 hover:text-[#F5A623] sm:flex"
        >
          <Heart size={23} />
          <span className="text-sm font-semibold">Wishlist</span>
        </Link>

        {/* Cart */}
        <Link
          to="/cart"
          className="relative flex items-center gap-1 hover:text-[#F5A623]"
        >
          <ShoppingCart size={28} />

          <span className="text-sm font-bold">Cart</span>

          <span className="absolute -top-3 left-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#F5A623] text-xs font-bold text-black">
            {cartCount}
          </span>
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>

      {/* Mobile Search */}
      <div className="px-4 pb-3 md:hidden">
        <form
          onSubmit={handleSearch}
          className="flex overflow-hidden rounded-lg bg-white"
        >
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-3 py-2 text-sm text-gray-800 outline-none"
          />

          <button
            type="submit"
            className="bg-[#F5A623] px-4 text-black"
          >
            <Search size={20} />
          </button>
        </form>
      </div>

      {/* Navigation Bar */}
      <nav className="hidden bg-[#032D17] md:block">
        <div className="mx-auto flex max-w-7xl items-center gap-8 px-4 py-3 text-sm font-medium">

          <Link
            to="/shop"
            className="flex items-center gap-2 hover:text-[#F5A623]"
          >
            <Menu size={18} />
            All Categories
          </Link>

          <Link to="/" className="hover:text-[#F5A623]">
            Home
          </Link>

          <Link to="/shop" className="hover:text-[#F5A623]">
            Shop
          </Link>

          <Link to="/shop?category=electronics" className="hover:text-[#F5A623]">
            Electronics
          </Link>

          <Link to="/shop?category=fashion" className="hover:text-[#F5A623]">
            Fashion
          </Link>

          <Link to="/shop?category=home" className="hover:text-[#F5A623]">
            Home & Kitchen
          </Link>

          <Link to="/shop?category=beauty" className="hover:text-[#F5A623]">
            Beauty
          </Link>

          <Link to="/contact" className="hover:text-[#F5A623]">
            Contact Us
          </Link>

        </div>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-green-800 bg-[#032D17] px-5 py-4 md:hidden">

          <div className="flex flex-col gap-4 text-sm font-medium">

            <Link onClick={() => setMenuOpen(false)} to="/">
              Home
            </Link>

            <Link onClick={() => setMenuOpen(false)} to="/shop">
              Shop
            </Link>

            <Link onClick={() => setMenuOpen(false)} to="/login">
              My Account
            </Link>

            <Link onClick={() => setMenuOpen(false)} to="/wishlist">
              Wishlist
            </Link>

            <Link onClick={() => setMenuOpen(false)} to="/cart">
              My Cart ({cartCount})
            </Link>

            <Link onClick={() => setMenuOpen(false)} to="/contact">
              Contact Us
            </Link>

          </div>
        </div>
      )}

    </header>
  );
}

export default Header;

