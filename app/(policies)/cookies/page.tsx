import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Cookie Policy", "Cookies, browser quote storage and optional Google Maps on the Active Orbit Inc website.", "/cookies");

export default function PolicyPage() {
  return <>
<h1>Cookie Policy</h1>
<p className="text-sm">Last updated: November 29, 2026</p>
<p>This page explains cookies and similar browser storage used with the Active Orbit Inc website. Cookies are small files that can be sent with web requests. Local storage stays in your browser and is separate from cookies.</p>
<h2>Saved quote list</h2>
<p>We use local storage named <code>active-orbit-quote-v1</code> to remember products, selected packages and quantities in your quote list. It does not contain your name, email address or inquiry message. It has no automatic expiration.</p>
<p>You can remove selections on the <Link href="/quote">quote list</Link> page or clear this website’s data in your browser settings. Blocking browser storage may prevent your list from being remembered between visits.</p>
<h2>Optional Google Map</h2>
<p>The contact page initially displays a map placeholder. No Google Map is loaded until you select “Load Google Map.” Once loaded, Google may receive your IP address and browser information and may read or set cookies. Google’s practices can depend on your browser and Google account settings.</p>
<p>You can use “Unload map” to remove the embedded map. This does not delete cookies Google already set; manage those through your browser or Google account. The choice to load the map is not saved between page visits. You can also open the address directly in Google Maps, which visits Google’s service.</p>
<p>Read <a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener noreferrer">how Google uses cookies</a> and <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google’s Privacy Policy</a>.</p>
<h2>Hosting and other technologies</h2>
<p>The application does not currently set advertising or analytics cookies or include advertising pixels. Hosting and security services may use technical data or essential technologies to deliver the site and prevent abuse. Third-party services opened through external links have their own storage practices.</p>
<h2>Your controls</h2>
<p>Most browsers let you block cookies, delete stored data and manage site permissions. Clearing site data removes your saved quote list. You can continue to browse the catalog and contact us without loading the map.</p>
<p>For questions, email <a href="mailto:info@activeorbita.com">info@activeorbita.com</a>. Our <Link href="/privacy">Privacy Policy</Link> explains how inquiry information is handled.</p>
  </>;
}
