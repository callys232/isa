import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — ISA Platform",
  description: "ISA Platform Privacy Policy. Learn how we collect, use, and protect your personal and farm data in compliance with NDPR 2019.",
};

const SECTIONS = [
  { title: "1. Who We Are", body: "ISA Technologies Ltd ('ISA', 'we', 'us') operates ISA Platform at isa-platform.ng. We are registered in Nigeria and comply with the Nigeria Data Protection Regulation (NDPR) 2019 and the Nigeria Data Protection Act 2023." },
  { title: "2. Data We Collect", body: "We collect: (a) Account data — name, email, phone, password hash. (b) Profile data — farm details, location, uploaded documents. (c) Transaction data — marketplace orders, rental bookings, invoice records. (d) Usage data — pages visited, features used, AI queries. (e) Device data — IP address, browser type, device ID. We do NOT collect data from users under 18." },
  { title: "3. How We Use Your Data", body: "We use your data to: provide and improve Platform services; process transactions and payments; send transactional emails and SMS (order confirmations, booking updates); personalise AI advisory responses; comply with legal obligations; prevent fraud and abuse. We do NOT sell your data to third parties." },
  { title: "4. Legal Basis", body: "We process data under: (a) Contract performance — to deliver services you've signed up for. (b) Legitimate interests — platform security, analytics, fraud prevention. (c) Consent — for marketing communications (you may withdraw at any time). (d) Legal obligation — NDPR compliance, tax records." },
  { title: "5. Data Sharing", body: "We share data only with: (a) Payment processors (Paystack) for transaction processing. (b) Equipment providers and marketplace sellers — limited to order/booking details needed to fulfil your transaction. (c) Cloud infrastructure providers (encrypted data only). (d) Law enforcement when required by court order. We never share your data with advertisers." },
  { title: "6. Data Storage & Security", body: "All data is stored on encrypted servers (AES-256). Documents are stored in isolated, access-controlled buckets. We conduct regular security audits. Passwords are hashed using bcrypt. We will notify you within 72 hours of any data breach affecting your account." },
  { title: "7. Your Rights (NDPR)", body: "Under NDPR, you have the right to: Access your data; Correct inaccurate data; Delete your account and associated data; Port your data to another service; Withdraw consent for marketing; Lodge a complaint with NITDA. To exercise these rights, email privacy@isa-platform.ng." },
  { title: "8. Cookies", body: "We use essential cookies (session management, authentication) and analytics cookies (usage tracking). You may disable non-essential cookies in your browser settings. Disabling essential cookies may prevent Platform login." },
  { title: "9. Retention", body: "We retain account data for the duration of your subscription plus 2 years for legal compliance. Transaction records are retained for 7 years (tax compliance). You may request earlier deletion of non-legal data at any time." },
  { title: "10. Changes to This Policy", body: "We may update this policy to reflect changes in law or our practices. We will notify you by email and in-app notification at least 14 days before material changes take effect." },
  { title: "11. Contact", body: "Privacy questions: privacy@isa-platform.ng | ISA Technologies Ltd, Lagos, Nigeria | NITDA Data Protection Officer reference available on request." },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-blue-900 to-indigo-800 py-14 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold text-white mb-3">Privacy Policy</h1>
          <p className="text-blue-300">Last updated: May 20, 2026 · Compliant with NDPR 2019 & NDPA 2023</p>
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="bg-green-50 border border-green-200 rounded-2xl p-5 mb-8 text-sm text-green-800">
          <strong>Summary:</strong> We collect your account, farm, and transaction data to run ISA Platform. We never sell your data. You have full NDPR rights including access, correction, and deletion. Contact privacy@isa-platform.ng anytime.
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
          <Link href="/terms" className="text-green-600 font-semibold hover:underline text-sm">Terms of Service →</Link>
          <Link href="/contact" className="text-green-600 font-semibold hover:underline text-sm">Contact Us →</Link>
          <Link href="/" className="text-gray-500 hover:underline text-sm">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
