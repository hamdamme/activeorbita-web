import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { businessAddress } from "@/lib/business";

export const metadata = pageMetadata("Privacy Policy", "How Active Orbit Inc handles website inquiries, quote lists and personal information.", "/privacy");

export default function PolicyPage() {
  return <>
<h1>Privacy Policy</h1>
<p className="text-sm">Last updated: November 29, 2026</p>
<p>Active Orbit Inc operates this wholesale catalog and inquiry website. This policy explains information handled through the site and how to contact us about privacy.</p>
<h2>Information you provide</h2>
<p>When you submit an inquiry, we receive your name, email address, optional company name, and message. Your message may include selected products, quantities, package choices and any delivery details you choose to provide. Please do not send payment-card numbers, passwords or sensitive personal information through this form.</p>
<h2>Website and device information</h2>
<p>Our hosting and security providers may process technical information such as IP addresses, browser details, requested pages and request times to deliver and protect the website. The site does not currently include advertising pixels or a visitor analytics script.</p>
<p>Your quote list is saved in your browser using local storage. It contains product selections, package choices and quantities, not your contact-form details. See our <Link href="/cookies">Cookie Policy</Link> for controls and third-party map information.</p>
<h2>How information is used and handled</h2>
<p>We use inquiry details to respond, prepare quotes, communicate about requested products and maintain related business records. The website sends inquiries to our database service, Supabase, and our email delivery service, Resend, for delivery to our business inbox. Vercel provides website hosting. These services process information needed to perform their functions.</p>
<p>Information may also be disclosed when required by law or necessary to protect legal rights and prevent misuse. The website does not provide a checkout or collect online payments.</p>
<h2>Google Maps and external links</h2>
<p>The contact-page map connects to Google only after you select “Load Google Map.” Google may then receive technical information and use cookies under its <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>. Opening Google Maps or WhatsApp takes you to a separate service governed by that provider’s policies.</p>
<h2>Retention and your choices</h2>
<p>Inquiry information may remain in our business inbox and database while needed to handle your request, related business records or legal obligations. Retention can vary with the nature of the inquiry and applicable recordkeeping requirements. Browser quote selections remain until you remove them or clear site data; there is no automatic expiration.</p>
<p>You can contact us to ask about, correct or request deletion of information you provided. Depending on your location and applicable law, you may have additional privacy rights. We may need to verify your identity before responding, and some records may need to be retained for legal reasons.</p>
<h2>Security and intended audience</h2>
<p>No website or email system can guarantee absolute security. This site is intended for business inquiries and is not directed to children under 13. If you believe a child has submitted personal information, contact us so we can review and address it.</p>
<h2>Contact and updates</h2>
<p>For privacy questions, email <a href="mailto:info@activeorbita.com">info@activeorbita.com</a>, call <a href="tel:+17738828507">773-882-8507</a>, or write to Active Orbit Inc, {businessAddress}. We will update this page and its date when these practices change.</p>
  </>;
}
