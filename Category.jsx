
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    id: 1,
    name: "Electronics",
    description: "Latest gadgets & devices",
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600",
  },
  {
    id: 2,
    name: "Fashion",
    description: "Style your everyday look",
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600",
  },
  {
    id: 3,
    name: "Home & Kitchen",
    description: "Make your home beautiful",
    category: "Home & Kitchen",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600",
  },
  {
    id: 4,
    name: "Beauty",
    description: "Beauty & skincare essentials",
    category: "Beauty",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600",
  },
  {
    id: 5,
    name: "Accessories",
    description: "Complete your style",
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
  },
  {
    id: 6,
    name: "Sports",
    description: "Fitness & sports products",
    category: "Sports",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600",
  },
];

function Category() {
  return (
    <section className="bg-[#F8FAF8] px-4 py-14">

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">

          <div>
            <p className="text-[#F5A623] font-semibold text-sm uppercase tracking-wider">
              Explore Collections
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#053C1F] mt-2">
              Shop By Category
            </h2>

            <p className="text-gray-500 mt-2">
              Find your favourite products in one place.
            </p>
          </div>

          <Link
            to="/shop"
            className="flex items-center gap-2 text-[#053C1F] font-semibold hover:text-[#F5A623] transition"
          >
            View All
            <ArrowRight size={18} />
          </Link>

        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">

          {categories.map((item) => (

            <Link
              key={item.id}
              to={`/shop?category=${encodeURIComponent(item.category)}`}
              className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-center p-4"
            >

              {/* Circular Category Image */}
              <div className="flex justify-center pt-2">

                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-[#F5A623]/30 shadow-md group-hover:border-[#053C1F] transition-all duration-300">

                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                </div>

              </div>

              {/* Category Name */}
              <h3 className="font-bold text-gray-800 mt-5 text-sm sm:text-base group-hover:text-[#053C1F] transition">
                {item.name}
              </h3>

              {/* Description */}
              <p className="text-xs text-gray-500 mt-2 leading-5">
                {item.description}
              </p>

              {/* Shop Now */}
              <div className="flex items-center justify-center gap-2 mt-4">

                <span className="text-xs font-bold text-[#053C1F]">
                  Shop Now
                </span>

                <ArrowRight
                  size={16}
                  className="text-[#F5A623] group-hover:translate-x-1 transition-transform"
                />

              </div>

            </Link>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Category;
