import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Us — ISA Platform",
  description:
    "Get in touch with the ISA Platform team. Enterprise sales, partnership inquiries, technical support, and media requests. We respond within 2 business hours.",
  alternates: { canonical: "https://isa-platform.ng/contact" },
};

export default function ContactPage() {
  return <ContactClient />;
}
