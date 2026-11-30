"use client";

import { useState } from "react";
import Link from "next/link";
import { businessAddress, mapsQuery, mapsUrl } from "@/lib/business";

export default function LocationMap() {
  const [loaded, setLoaded] = useState(false);
  return (
    <section className="mt-8" aria-labelledby="location-heading">
      <h3 id="location-heading" className="text-lg font-semibold">Our location</h3>
      <address className="mt-2 text-sm not-italic leading-6 text-neutral-600">{businessAddress}</address>
      <div className="relative mt-4 aspect-square overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50">
        {loaded ? <iframe title="Google Map showing Active Orbit Inc at 1688 Barclay Blvd" src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`} className="absolute inset-0 h-full w-full border-0" referrerPolicy="no-referrer" allowFullScreen /> : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <p className="text-base font-semibold">Find Active Orbit Inc</p>
            <p className="mt-3 max-w-xs text-sm leading-6 text-neutral-600">Loading the map connects to Google, which may receive your IP address and use cookies.</p>
            <button type="button" onClick={() => setLoaded(true)} className="mt-5 min-h-11 rounded-lg bg-neutral-900 px-5 py-3 text-sm font-medium text-white hover:bg-neutral-700">Load Google Map</button>
            <Link href="/cookies" className="mt-3 inline-flex min-h-11 items-center text-sm underline underline-offset-4">About map cookies</Link>
          </div>
        )}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm">
        <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-medium underline underline-offset-4">Open in Google Maps ↗</a>
        {loaded && <button type="button" onClick={() => setLoaded(false)} className="min-h-11 underline underline-offset-4">Unload map</button>}
      </div>
    </section>
  );
}
