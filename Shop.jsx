
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, Search, X } from "lucide-react";

import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [maxPrice, setMaxPrice] = useState(10000);

  // Get all categories
  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search filter
    if (search.trim()) {
      result = result.filter((product) =>
        (product.name || product.title || "")
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    // Category filter
    if (category !== "All") {
      result = result.filter(
        (product) => product.category === category
      );
    }

    // Price filter
    result = result.filter(
      (product) => Number(product.price) <= maxPrice
    );

    // Sorting
    if (sortBy === "low-high") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "high-low") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name") {
      result.sort((a, b) =>
        (a.name || a.title || "").localeCompare(
          b.name || b.title || ""
        )
      );
    }

    return result;
  }, [search, category, sortBy, maxPrice]);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);

    if (value.trim()) {
      setSearchParams({ search: value });
    } else {
      setSearchParams({});
    }
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setSortBy("default");
    setMaxPrice(10000);
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-[#F8FAF8]">

      {/* Page Header */}
      <section className="bg-[#053C1F] px-4 py-12 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="mb-2 text-sm font-medium text-orange-300">
            SHOPORA COLLECTION
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">
            Explore Our Products
          </h1>

          <p className="mt-3 max-w-xl text-sm text-gray-200 sm:text-base">
            Discover amazing products at great prices.
            Shop smart, live better with Shopora.
          </p>
        </div>
      </section>

      {/* Main Shop Section */}
      <section className="mx-auto max-w-7xl px-4 py-10">

        {/* Search and Sort */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

          {/* Search */}
          <div className="relative w-full md:max-w-md">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={handleSearch}
              className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-12 pr-10 outline-none transition focus:border-[#053C1F] focus:ring-2 focus:ring-[#053C1F]/10"
            />

            {search && (
              <button
                onClick={() => {
                  setSearch("");
                  setSearchParams({});
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500"
                aria-label="Clear search"
              >
                <X size={18} />
              </button>
            )}
          </div>

          {/* Sorting */}
          <div className="flex items-center gap-3">
            <SlidersHorizontal
              size={20}
              className="text-[#053C1F]"
            />

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#053C1F] sm:w-auto"
            >
              <option value="default">Default Sorting</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">

          {/* Sidebar Filters */}
          <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">
                Filters
              </h2>

              <button
                onClick={clearFilters}
                className="text-sm font-semibold text-[#053C1F] hover:text-orange-500"
              >
                Clear All
              </button>
            </div>

            {/* Categories */}
            <div>
              <h3 className="mb-4 font-semibold text-gray-800">
                Categories
              </h3>

              <div className="space-y-3">
                {categories.map((item) => (
                  <button
                    key={item}
                    onClick={() => setCategory(item)}
                    className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                      category === item
                        ? "bg-[#053C1F] font-semibold text-white"
                        : "text-gray-600 hover:bg-green-50 hover:text-[#053C1F]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="mt-8 border-t border-gray-100 pt-6">
              <h3 className="mb-4 font-semibold text-gray-800">
                Maximum Price
              </h3>

              <input
                type="range"
                min="500"
                max="10000"
                step="500"
                value={maxPrice}
                onChange={(e) =>
                  setMaxPrice(Number(e.target.value))
                }
                className="w-full accent-[#053C1F]"
              />

              <div className="mt-3 flex justify-between text-sm text-gray-600">
                <span>₹500</span>
                <span className="font-bold text-[#053C1F]">
                  ₹{maxPrice.toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </aside>

          {/* Products */}
          <div className="lg:col-span-3">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  All Products
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Showing {filteredProducts.length} products
                </p>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-gray-100 bg-white px-5 py-16 text-center">
                <Search
                  size={42}
                  className="mx-auto mb-4 text-gray-300"
                />

                <h3 className="text-xl font-bold text-gray-800">
                  No Products Found
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Try changing your search or filters.
                </p>

                <button
                  onClick={clearFilters}
                  className="mt-5 rounded-lg bg-[#053C1F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#032D17]"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Shop;
