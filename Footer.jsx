import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Send,
  ShoppingBag,
  Heart,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-[#032D17] text-white mt-16">

      {/* Newsletter Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12">
        <div className="bg-[#053C1F] rounded-3xl p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8">

          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              Subscribe to Our Newsletter
            </h2>

            <p className="text-green-100 text-sm md:text-base">
              Get updates about new products and special offers.
            </p>
          </div>

          <form
            className="w-full md:w-[450px] flex bg-white rounded-xl p-1.5"
            onSubmit={(e) => {
              e.preventDefault();

              const email = e.target.email.value;

              if (email) {
                const subscribers = JSON.parse(
                  localStorage.getItem("shoporaSubscribers") || "[]"
                );

                if (subscribers.includes(email)) {
                  alert("You are already subscribed!");
                  return;
                }

                subscribers.push(email);

                localStorage.setItem(
                  "shoporaSubscribers",
                  JSON.stringify(subscribers)
                );

                alert("Thank you for subscribing!");
                e.target.reset();
              }
            }}
          >
            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              required
              className="flex-1 min-w-0 px-3 md:px-4 py-3 text-gray-800 outline-none rounded-xl text-sm"
            />

            <button
              type="submit"
              className="bg-[#F5A623] hover:bg-orange-500 text-[#032D17] px-4 md:px-6 rounded-lg font-bold flex items-center gap-2 transition"
            >
              <span className="hidden sm:block">Subscribe</span>
              <Send size={18} />
            </button>
          </form>

        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3 mb-5">
              <div className="w-12 h-12 bg-[#F5A623] rounded-xl flex items-center justify-center">
                <ShoppingBag size={27} className="text-[#032D17]" />
              </div>

              <span className="text-2xl font-extrabold tracking-wide">
                Shopora
              </span>
            </Link>

            <p className="text-green-100 text-sm leading-7 mb-6">
              Your one-stop destination for quality products
              at amazing prices. Shop smart, live better with Shopora.
            </p>

            <div className="flex items-center gap-3">

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F5A623] hover:text-[#032D17] flex items-center justify-center transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F5A623] hover:text-[#032D17] flex items-center justify-center transition"
              >
                <FaInstagram />
              </a>

              <a
                href="https://www.twitter.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F5A623] hover:text-[#032D17] flex items-center justify-center transition"
              >
                <FaTwitter />
              </a>

              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F5A623] hover:text-[#032D17] flex items-center justify-center transition"
              >
                <FaYoutube />
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-[#F5A623]">
              Quick Links
            </h3>

            <ul className="space-y-4 text-sm text-green-100">

              <li>
                <Link to="/" className="footer-link">
                  <ArrowRight size={15} /> Home
                </Link>
              </li>

              <li>
                <Link to="/shop" className="footer-link">
                  <ArrowRight size={15} /> Shop
                </Link>
              </li>

              <li>
                <Link to="/cart" className="footer-link">
                  <ArrowRight size={15} /> My Cart
                </Link>
              </li>

              <li>
                <Link to="/wishlist" className="footer-link">
                  <ArrowRight size={15} /> Wishlist
                </Link>
              </li>

              <li>
                <Link to="/login" className="footer-link">
                  <ArrowRight size={15} /> My Account
                </Link>
              </li>

            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-[#F5A623]">
              Customer Support
            </h3>

            <ul className="space-y-4 text-sm text-green-100">

              <li>
                <Link to="/faq" className="footer-link">
                  <ArrowRight size={15} /> FAQs
                </Link>
              </li>

              <li>
                <Link to="/orders" className="footer-link">
                  <ArrowRight size={15} /> Track Order
                </Link>
              </li>

              <li>
                <Link to="/shipping" className="footer-link">
                  <ArrowRight size={15} /> Shipping Policy
                </Link>
              </li>

              <li>
                <Link to="/returns" className="footer-link">
                  <ArrowRight size={15} /> Return Policy
                </Link>
              </li>

              <li>
                <Link to="/contact" className="footer-link">
                  <ArrowRight size={15} /> Contact Us
                </Link>
              </li>

            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-[#F5A623]">
              Contact Us
            </h3>

            <ul className="space-y-5 text-sm text-green-100">

              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-[#F5A623] shrink-0" />
                <span>
                  Shopora Online Store,
                  India
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Phone size={20} className="text-[#F5A623] shrink-0" />
                <span>+91 98765 43210</span>
              </li>

              <li className="flex items-center gap-3">
                <Mail size={20} className="text-[#F5A623] shrink-0" />
                <span>support@shopora.com</span>
              </li>

            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

          <div className="flex flex-col md:flex-row justify-between items-center gap-5">

            <p className="text-sm text-green-100 text-center">
              © {new Date().getFullYear()} Shopora. All Rights Reserved.
            </p>

            <div className="flex flex-wrap justify-center gap-5 text-sm text-green-100">

              <Link
                to="/privacy"
                className="hover:text-[#F5A623] transition"
              >
                Privacy Policy
              </Link>

              <Link
                to="/terms"
                className="hover:text-[#F5A623] transition"
              >
                Terms & Conditions
              </Link>

            </div>

            <p className="flex items-center gap-1 text-sm text-green-100">
              Made with <Heart size={15} className="text-red-400 fill-red-400" /> by Shopora
            </p>

          </div>

        </div>
      </div>

    </footer>
  );
}

export default Footer;
