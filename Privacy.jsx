import { ShieldCheck, Lock, Eye, Database, Mail } from "lucide-react";

function Privacy() {
  const sections = [
    {
      icon: Eye,
      title: "1. Information We Collect",
      content:
        "We may collect information such as your name, email address, phone number, shipping address and other details when you create an account or place an order on Shopora.",
    },
    {
      icon: Database,
      title: "2. How We Use Your Information",
      content:
        "Your information may be used to process orders, manage your account, improve our website, provide customer support and communicate important updates.",
    },
    {
      icon: Lock,
      title: "3. Data Security",
      content:
        "We take reasonable steps to protect your personal information. However, no online system can guarantee complete security. This demo website does not use a secure production backend.",
    },
    {
      icon: ShieldCheck,
      title: "4. Cookies and Storage",
      content:
        "Shopora demo may use browser localStorage to save cart items, wishlist details, account information and other website preferences. This data is stored on your device.",
    },
    {
      icon: Eye,
      title: "5. Sharing of Information",
      content:
        "We do not intentionally sell personal information. In a real store, information may be shared with delivery partners, payment providers or services necessary to fulfill orders.",
    },
    {
      icon: Mail,
      title: "6. Contact Us",
      content:
        "If you have any questions about this Privacy Policy, you can contact us at support@shopora.com.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAF8] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-[#053C1F] text-white rounded-2xl flex items-center justify-center mx-auto mb-5">
            <ShieldCheck size={32} />
          </div>

          <h1 className="text-3xl md:text-5xl font-bold text-[#053C1F]">
            Privacy Policy
          </h1>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Your privacy matters to us. Learn how Shopora collects,
            uses and protects your personal information.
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
            Shopora respects your privacy and is committed to protecting
            your personal information. This Privacy Policy explains
            what information may be collected when you use our website
            and how that information may be used.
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
            Your Privacy, Our Priority
          </h2>

          <p className="text-green-100 leading-7">
            Thank you for trusting Shopora. We are committed to
            providing a transparent and safe shopping experience.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Privacy;