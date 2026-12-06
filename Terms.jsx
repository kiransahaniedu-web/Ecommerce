import {
  FileText,
  ShoppingBag,
  CreditCard,
  Truck,
  RefreshCcw,
  AlertCircle,
} from "lucide-react";

function Terms() {
  const sections = [
    {
      icon: ShoppingBag,
      title: "1. Use of Website",
      content:
        "By accessing Shopora, you agree to use our website responsibly and follow applicable laws. You must not misuse the website or attempt to disrupt its services.",
    },
    {
      icon: CreditCard,
      title: "2. Orders and Payments",
      content:
        "All orders are subject to availability and confirmation. Product prices and offers may change without prior notice. Payment methods displayed on the website may vary.",
    },
    {
      icon: Truck,
      title: "3. Shipping and Delivery",
      content:
        "Delivery times are estimates and may vary depending on location, availability and other circumstances. Shopora will make reasonable efforts to deliver orders within the estimated time.",
    },
    {
      icon: RefreshCcw,
      title: "4. Returns and Refunds",
      content:
        "Return and refund eligibility depends on the product and applicable return policy. Customers should contact support for assistance with damaged, defective or incorrect products.",
    },
    {
      icon: AlertCircle,
      title: "5. Product Information",
      content:
        "We try to provide accurate product descriptions, images and prices. Minor differences in product appearance, color or specifications may occur.",
    },
    {
      icon: FileText,
      title: "6. Limitation of Liability",
      content:
        "To the extent permitted by applicable law, Shopora is not responsible for indirect losses arising from the use of the website, service interruptions or unforeseen circumstances.",
    },
    {
      icon: FileText,
      title: "7. Changes to Terms",
      content:
        "We may update these Terms and Conditions from time to time. Updated terms will be published on this page.",
    },
    {
      icon: FileText,
      title: "8. Contact Information",
      content:
        "For questions regarding these Terms and Conditions, contact us at support@shopora.com.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAF8] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-[#053C1F] text-white rounded-2xl flex items-center justify-center mx-auto mb-5">
            <FileText size={32} />
          </div>

          <h1 className="text-3xl md:text-5xl font-bold text-[#053C1F]">
            Terms & Conditions
          </h1>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Please read these terms carefully before using
            Shopora or placing an order.
          </p>

          <p className="text-sm text-gray-400 mt-3">
            Last updated: November 27, 2026
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 mb-8">
          <h2 className="text-xl font-bold text-[#053C1F] mb-3">
            Welcome to Shopora
          </h2>

          <p className="text-gray-600 leading-7">
            These Terms and Conditions govern your use of the Shopora
            website. By visiting, browsing or using our website,
            you agree to these terms. If you do not agree,
            please discontinue using the website.
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-5">
          {sections.map((section, index) => {
            const Icon = section.icon;

            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-[#053C1F]/10 text-[#053C1F] flex items-center justify-center">
                    <Icon size={24} />
                  </div>

                  <div>
                    <h2 className="text-lg md:text-xl font-bold text-[#053C1F] mb-3">
                      {section.title}
                    </h2>

                    <p className="text-gray-600 leading-7">
                      {section.content}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom */}
        <div className="mt-10 text-center bg-[#053C1F] rounded-2xl p-8 text-white">
          <h2 className="text-xl font-bold mb-3">
            Shop Smart, Live Better
          </h2>

          <p className="text-green-100 leading-7">
            By using Shopora, you agree to our terms.
            Thank you for shopping with us!
          </p>
        </div>

      </div>
    </div>
  );
}

export default Terms;