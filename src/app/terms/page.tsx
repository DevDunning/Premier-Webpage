import Link from "next/link";

const title = "Terms & Conditions | Premier Furniture";
const description = "Read the terms for using the Premier Furniture website and checking product details with our Tennessee showrooms.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/terms" },
  openGraph: { title, description, url: "/terms", siteName: "Premier Furniture", type: "website" as const },
};

export default function TermsPage() {
  return (
    <main id="main-content" className="bg-white py-20">
      <div className="max-w-4xl mx-auto px-6">

        <h1 className="text-3xl font-semibold">Terms & Conditions</h1>
        <p className="text-sm text-gray-500 mt-2">
          Last updated: June 2026
        </p>

        <div className="mt-8 space-y-6 text-gray-700 text-sm leading-relaxed">

          <p>
            This website is operated by Premier Furniture. By using this site,
            you agree to the terms outlined below.
          </p>

          <p>
            Product information, pricing, availability, and promotions are subject
            to change at any time without notice. Errors may occur and are not binding.
          </p>

          <p>
            All purchases, special orders, and deliveries are subject to confirmation
            and availability from manufacturers and suppliers.
          </p>

          <p>
            Delivery timelines are estimates only and may vary due to supply chain
            or logistics conditions.
          </p>

          <p>
            We reserve the right to refuse service, cancel orders, or modify offerings
            at our discretion.
          </p>

          <p>
            For questions regarding these terms, call either <Link href="/#contact" className="underline">Premier showroom</Link>.
          </p>

        </div>
      </div>
    </main>
  );
}
