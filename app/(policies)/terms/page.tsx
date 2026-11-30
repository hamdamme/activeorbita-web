import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { businessAddress } from "@/lib/business";

export const metadata = pageMetadata("Site Terms", "Terms for using the Active Orbit Inc wholesale catalog and requesting product quotes.", "/terms");

export default function PolicyPage() {
  return <>
<h1>Site Terms</h1>
<p className="text-sm">Last updated: November 29, 2026</p>
<p>These terms describe use of the Active Orbit Inc website, product catalog and inquiry tools. Please contact us if you need clarification before relying on catalog information.</p>
<h2>Catalog and quote requests</h2>
<p>This website helps businesses discover products and request wholesale quotes. Adding items to a quote list or submitting an inquiry does not place an order, reserve stock or create a purchase contract. We confirm availability, exact product specifications, packaging, quantities, pricing and delivery arrangements separately.</p>
<p>Payment, shipping, returns, cancellations and warranty arrangements must be confirmed in the applicable written quote or order agreement. These site terms do not replace those arrangements or rights provided by applicable law.</p>
<h2>Product information and suitability</h2>
<p>Product descriptions and photos are reference information and may change. Images labeled representative may show a product family or a different package size. Internal catalog SKUs are not necessarily manufacturer part numbers.</p>
<p>Before ordering, confirm the exact item, size, grade, package and intended use. For vehicle parts and lubricants, check compatibility with the vehicle or equipment manufacturer’s requirements and provide relevant application details. A catalog listing is not a guarantee of fitment or availability.</p>
<h2>Responsible use</h2>
<p>Provide accurate inquiry details and only information you are authorized to share. Do not use the site to send unlawful or abusive content, distribute malicious software, interfere with service or attempt unauthorized access to systems or information.</p>
<h2>Content and trademarks</h2>
<p>Active Orbit branding and website content are protected by applicable intellectual-property laws. Manufacturer names, trademarks and product images belong to their respective owners. Their appearance identifies products and does not by itself establish an authorized-dealer relationship or endorsement.</p>
<h2>External services and availability</h2>
<p>Google Maps, WhatsApp and other linked services operate under their own terms and privacy policies. We do not control their content or availability. We aim to keep this website accurate and available, but errors or interruptions can occur; contact us to verify information important to a purchase.</p>
<h2>Privacy</h2>
<p>See our <Link href="/privacy">Privacy Policy</Link> and <Link href="/cookies">Cookie Policy</Link> for information about inquiries, browser storage and the optional map.</p>
<h2>Contact and changes</h2>
<p>Contact Active Orbit Inc at <a href="mailto:info@activeorbita.com">info@activeorbita.com</a>, <a href="tel:+17738828507">773-882-8507</a>, or {businessAddress}. Updates to these site terms will appear here with a revised date.</p>
  </>;
}
