import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service — ISA Platform",
  description: "ISA Platform Terms of Service. Read our terms for using the ISA agricultural SaaS platform, marketplace, equipment rental, and AI advisory services.",
};

const SECTIONS = [
  { title: "1. Acceptance of Terms", body: "By accessing or using ISA Platform ('the Platform'), you agree to be bound by these Terms of Service. If you do not agree, please do not use the Platform. ISA Platform is operated by ISA Technologies Ltd, registered in Nigeria." },
  { title: "2. Eligibility", body: "You must be at least 18 years old and legally able to enter into a binding contract under Nigerian law. By registering, you confirm that all information you provide is accurate and complete." },
  { title: "3. Platform Services", body: "ISA Platform provides agricultural SaaS tools including: AI crop advisory, farm schedule management, agro marketplace, equipment rental marketplace, invoice management, IoT sensor dashboards, and awareness content. Services may be modified, suspended, or discontinued at any time." },
  { title: "4. Marketplace & Equipment Rental", body: "ISA acts as an intermediary between buyers/renters and sellers/providers. We earn an affiliate commission (8–15%) on completed transactions. ISA does not own, inspect, or warrant any listed equipment or produce. Users must conduct their own due diligence. Disputes are handled through our escrow and resolution process." },
  { title: "5. User Accounts", body: "You are responsible for maintaining the confidentiality of your account credentials. You must notify ISA immediately of any unauthorized use. ISA reserves the right to suspend or terminate accounts that violate these terms." },
  { title: "6. Payments & Refunds", body: "Payments are processed via Paystack. Subscription fees are non-refundable after 7 days. Rental deposits are refunded within 5 business days upon satisfactory equipment return. ISA Platform subscription refund requests within 7 days will be processed within 10 business days." },
  { title: "7. Data & Privacy", body: "Your use of the Platform is also governed by our Privacy Policy. We collect and process data as described therein in compliance with NDPR 2019 and applicable Nigerian data protection law." },
  { title: "8. Intellectual Property", body: "All Platform content, AI models, software, and designs are owned by ISA Technologies Ltd. You may not reproduce, distribute, or create derivative works without written permission." },
  { title: "9. Limitation of Liability", body: "ISA Platform is provided 'as is'. To the maximum extent permitted by law, ISA shall not be liable for indirect, incidental, or consequential damages arising from use of the Platform, including crop losses, equipment damage, or market losses." },
  { title: "10. Governing Law", body: "These Terms are governed by the laws of the Federal Republic of Nigeria. Disputes shall be resolved by arbitration under the Lagos Court of Arbitration rules, with proceedings in Lagos, Nigeria." },
  { title: "11. Changes to Terms", body: "ISA may update these Terms at any time. Continued use of the Platform after changes constitutes acceptance of the new Terms. Material changes will be notified via email or in-app notification." },
  { title: "12. Contact", body: "For questions about these Terms, contact: hello@isa-platform.ng | ISA Technologies Ltd, Lagos, Nigeria." },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 py-14 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold text-white mb-3">Terms of Service</h1>
          <p className="text-gray-400">Last updated: May 20, 2026 · Effective immediately</p>
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-8 text-sm text-amber-800">
          <strong>Summary:</strong> ISA Platform is a Nigerian agricultural SaaS platform. By using it, you agree to these terms. We earn commissions on marketplace and rental transactions. Payments are via Paystack. Nigerian law governs disputes.
        </div>
        <div className="space-y-8">
          {SECTIONS.map(s => (
            <div key={s.title} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-all">
              <h2 className="font-extrabold text-gray-800 text-lg mb-3">{s.title}</h2>
              <p className="text-gray-600 text-sm leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center flex gap-4 justify-center flex-wrap">
          <Link href="/privacy" className="text-green-600 font-semibold hover:underline text-sm">Privacy Policy →</Link>
          <Link href="/contact" className="text-green-600 font-semibold hover:underline text-sm">Contact Us →</Link>
          <Link href="/" className="text-gray-500 hover:underline text-sm">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
