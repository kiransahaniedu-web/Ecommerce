import { Link } from "react-router-dom";
import { ArrowRight, ShoppingBag, Truck, ShieldCheck } from "lucide-react";

function Hero() {
  return (
    <section className="px-4 pt-6 pb-10">
      <div className="max-w-7xl mx-auto">

        <div className="relative overflow-hidden rounded-3xl bg-[#053C1F]">

          {/* Background Decoration */}
          <div className="absolute -top-28 -right-20 w-96 h-96 bg-white/5 rounded-full" />
          <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-[#F5A623]/10 rounded-full" />

          <div className="relative z-10 grid md:grid-cols-2 items-center gap-8 px-6 py-12 sm:px-10 lg:px-16 lg:py-16">

            {/* Left Content */}
            <div className="text-white">

              <span className="inline-flex items-center gap-2 bg-white/10 text-[#F5A623] px-4 py-2 rounded-full text-sm font-semibold">
                <ShoppingBag size={16} />
                Welcome to Shopora
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mt-6">
                Discover Your
                <span className="block text-[#F5A623]">
                  Shopping Style
                </span>
              </h1>

              <p className="text-green-100 text-base sm:text-lg leading-8 mt-5 max-w-lg">
                Explore amazing products, enjoy exclusive deals and
                experience smarter shopping with Shopora.
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4 mt-8">

                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 bg-[#F5A623] hover:bg-yellow-500 text-[#053C1F] font-bold px-7 py-3.5 rounded-xl transition duration-300"
                >
                  Shop Now
                  <ArrowRight size={19} />
                </Link>

                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 border border-white/50 hover:bg-white hover:text-[#053C1F] text-white font-semibold px-7 py-3.5 rounded-xl transition duration-300"
                >
                  Explore Products
                </Link>

              </div>

              {/* Features */}
              <div className="flex flex-wrap gap-6 mt-10">

                <div className="flex items-center gap-2">
                  <Truck size={21} className="text-[#F5A623]" />
                  <span className="text-sm text-green-100">
                    Fast Delivery
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <ShieldCheck size={21} className="text-[#F5A623]" />
                  <span className="text-sm text-green-100">
                    Secure Shopping
                  </span>
                </div>

              </div>

            </div>

            {/* Right Image */}
            <div className="relative flex justify-center items-center">

              <div className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-[#F5A623]/15 rounded-full blur-2xl" />

              <img
                src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=900"
                alt="Shopora shopping collection"
                className="relative z-10 w-full max-w-lg h-64 sm:h-80 lg:h-[420px;] object-cover rounded-2xl shadow-2xl"
              />

              {/* Offer Card */}
              <div className="absolute z-20 bottom-5 left-2 sm:left-0 bg-white rounded-xl shadow-xl px-5 py-4">
                <p className="text-xs text-gray-500 font-medium">
                  Special Offers
                </p>

                <h3 className="text-2xl font-extrabold text-[#053C1F]">
                  Up to 50% OFF
                </h3>

                <p className="text-xs text-gray-500 mt-1">
                  On selected products
                </p>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
