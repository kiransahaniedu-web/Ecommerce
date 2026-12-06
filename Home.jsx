
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  Headphones,
  RefreshCcw,
  Star,
  ShoppingBag,
  Zap,
} from "lucide-react";

import Hero from "../components/Hero";
import Category from "../components/Category";
import ProductCard from "../components/ProductCard";
import Newsletter from "../components/Newsletter";

import products from "../data/products";

function Home() {
  // Show only first 8 products
  const featuredProducts = products.slice(0, 8);

  const features = [
    {
      id: 1,
      icon: Truck,
      title: "Free Delivery",
      description: "Free shipping on orders above ₹999",
    },
    {
      id: 2,
      icon: ShieldCheck,
      title: "Secure Payment",
      description: "100% secure and safe payments",
    },
    {
      id: 3,
      icon: Headphones,
      title: "24/7 Support",
      description: "Friendly customer support anytime",
    },
    {
      id: 4,
      icon: RefreshCcw,
      title: "Easy Returns",
      description: "Simple and hassle-free returns",
    },
  ];

  return (
    <main className="bg-[#F8FAF8] min-h-screen">

      {/* Hero Section */}
      <Hero />

      {/* Category Section */}
      <Category />

      {/* Featured Products */}
      <section className="px-4 py-12">
        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">

            <div>
              <p className="text-[#F5A623] font-semibold text-sm uppercase tracking-wider">
                Our Best Collection
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold text-[#053C1F] mt-2">
                Trending Products
              </h2>

              <p className="text-gray-500 mt-2">
                Discover our most popular products.
              </p>
            </div>

            <Link
              to="/shop"
              className="flex items-center gap-2 text-[#053C1F] font-semibold hover:text-[#F5A623] transition"
            >
              View All Products
              <ArrowRight size={18} />
            </Link>

          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>

        </div>
      </section>

      {/* Special Offer Banner */}
      <section className="px-4 py-10">
        <div className="max-w-7xl mx-auto">

          <div className="relative overflow-hidden rounded-3xl bg-[#053C1F] px-6 py-12 sm:px-12 lg:px-16">

            <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-white/5" />
            <div className="absolute -bottom-24 left-1/3 w-72 h-72 rounded-full bg-[#F5A623]/10" />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">

              <div className="text-white max-w-xl">

                <div className="flex items-center gap-2 text-[#F5A623] font-semibold mb-4">
                  <Zap size={20} />
                  <span>Limited Time Offer</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                  Mega Shopping
                  <span className="block text-[#F5A623]">
                    Sale Is Live!
                  </span>
                </h2>

                <p className="text-green-100 mt-4 leading-7">
                  Grab your favourite products at amazing prices.
                  Don't miss out on exciting deals and offers.
                </p>

                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 mt-7 bg-[#F5A623] hover:bg-yellow-500 text-[#053C1F] font-bold px-7 py-3.5 rounded-xl transition"
                >
                  Explore Deals
                  <ArrowRight size={19} />
                </Link>

              </div>

              <div className="text-center bg-white/10 border border-white/20 rounded-3xl p-8 sm:p-10 backdrop-blur-sm">

                <ShoppingBag
                  size={55}
                  className="text-[#F5A623] mx-auto mb-4"
                />

                <p className="text-green-100 font-medium">
                  Special Discount
                </p>

                <h3 className="text-6xl sm:text-7xl font-black text-[#F5A623] mt-2">
                  50%
                </h3>

                <p className="text-white font-semibold mt-2">
                  OFF
                </p>

              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Why Choose Shopora */}
      <section className="px-4 py-14">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-10">

            <p className="text-[#F5A623] font-semibold text-sm uppercase tracking-wider">
              Our Services
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#053C1F] mt-2">
              Why Choose Shopora?
            </h2>

            <p className="text-gray-500 mt-3">
              We make your shopping experience simple and enjoyable.
            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.id}
                  className="bg-white border border-gray-100 rounded-2xl p-7 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
                >

                  <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-2xl bg-green-50">
                    <Icon
                      size={30}
                      className="text-[#053C1F]"
                    />
                  </div>

                  <h3 className="font-bold text-gray-800 mt-5 text-lg">
                    {feature.title}
                  </h3>

                  <p className="text-gray-500 text-sm mt-2 leading-6">
                    {feature.description}
                  </p>

                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="px-4 py-10">
        <div className="max-w-7xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-gray-100">

          <div className="grid md:grid-cols-2 gap-8 items-center">

            <div>
              <p className="text-[#F5A623] font-semibold text-sm uppercase tracking-wider">
                Happy Customers
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold text-[#053C1F] mt-3">
                Shopping Made Better With Shopora
              </h2>

              <p className="text-gray-500 mt-4 leading-7">
                Discover quality products, great prices and a
                convenient shopping experience all in one place.
              </p>

              <Link
                to="/shop"
                className="inline-flex items-center gap-2 mt-6 text-[#053C1F] font-bold hover:text-[#F5A623] transition"
              >
                Start Shopping
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="bg-[#F8FAF8] rounded-2xl p-8 text-center">

              <div className="flex justify-center gap-1 text-[#F5A623]">
                {[1, 2, 3, 4, 5].map((item) => (
                  <Star
                    key={item}
                    size={25}
                    fill="currentColor"
                  />
                ))}
              </div>

              <h3 className="text-4xl font-extrabold text-[#053C1F] mt-4">
                Shop Smart
              </h3>

              <p className="text-gray-500 mt-2">
                Live Better with Shopora
              </p>

            </div>

          </div>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />

    </main>
  );
}

export default Home;
