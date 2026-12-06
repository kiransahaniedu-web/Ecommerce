import { useState } from "react";
import { Mail, ArrowRight, CheckCircle } from "lucide-react";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    // Demo subscription
    const subscribers = JSON.parse(
      localStorage.getItem("shoporaSubscribers") || "[]"
    );

    if (subscribers.includes(email.trim().toLowerCase())) {
      setMessage("You are already subscribed!");
      return;
    }

    subscribers.push(email.trim().toLowerCase());

    localStorage.setItem(
      "shoporaSubscribers",
      JSON.stringify(subscribers)
    );

    setMessage("Thank you for subscribing!");
    setEmail("");
  };

  return (
    <section className="px-4 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-[#053C1F] px-6 py-12 sm:px-12 lg:px-16">

          {/* Background Decoration */}
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/5" />
          <div className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-white/5" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center">

            {/* Newsletter Content */}
            <div className="text-white">

              <div className="inline-flex items-center gap-2 bg-white/10 text-green-100 px-4 py-2 rounded-full text-sm mb-5">
                <Mail size={16} />
                <span>Stay Connected</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Get the Latest
                <span className="block text-[#F5A623]">
                  Deals & Offers!
                </span>
              </h2>

              <p className="text-green-100 mt-5 leading-7 max-w-lg">
                Subscribe to our newsletter and receive exclusive offers,
                new product updates and exciting shopping deals directly
                in your inbox.
              </p>

            </div>

            {/* Newsletter Form */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl">

              <h3 className="text-xl font-bold text-gray-900">
                Subscribe to Newsletter
              </h3>

              <p className="text-gray-500 text-sm mt-2 mb-6">
                Join the Shopora community today!
              </p>

              <form onSubmit={handleSubscribe}>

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
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setMessage("");
                    }}
                    placeholder="Enter your email"
                    className="w-full pl-12 pr-4 py-3.5 border border-gray-200 rounded-xl outline-none focus:border-[#053C1F] focus:ring-2 focus:ring-green-100"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full mt-4 flex items-center justify-center gap-2 bg-[#053C1F] hover:bg-[#032D17] text-white font-semibold py-3.5 rounded-xl transition duration-300"
                >
                  Subscribe Now
                  <ArrowRight size={18} />
                </button>

              </form>

              {/* Success Message */}
              {message && (
                <div className="flex items-center gap-2 mt-4 text-sm text-[#053C1F] font-medium">
                  <CheckCircle size={18} />
                  <span>{message}</span>
                </div>
              )}

              <p className="text-xs text-gray-400 text-center mt-5">
                No spam. Unsubscribe anytime.
              </p>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
