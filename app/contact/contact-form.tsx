"use client";

import Link from "next/link";
import LocationMap from "./location-map";
import { FormEvent, useRef, useState } from "react";

export default function ContactForm({ initialMessage, basketInquiry = false }: { initialMessage: string; basketInquiry?: boolean }) {
  const submitting = useRef(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    website: "",
    message: initialMessage,
  });

  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error" | "loading";
    message: string;
  }>({
    type: "idle",
    message: "",
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true;

    setStatus({
      type: "loading",
      message: "Sending your inquiry...",
    });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.error || "Unable to confirm receipt. Please try again or call 773-882-8507.");
      }

      setStatus({
        type: "success",
        message: result.message || "Your inquiry was received successfully.",
      });

      setFormData({
        name: "",
        email: "",
        company: "",
        website: "",
        message: "",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    } finally {
      submitting.current = false;
    }
  }

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  return (
    <main className="bg-white text-gray-900">
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gray-500">
              Contact
            </p>
            <h1 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl">
              Connect with Active Orbit INC for business inquiries
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              We welcome conversations related to wholesale distribution, export
              opportunities, product inquiries, and long-term business partnerships.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-gray-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold">Business Information</h2>

            <div className="mt-8 space-y-5 text-gray-700">
              <div className="rounded-2xl bg-gray-50 px-5 py-4">
                <span className="block text-sm font-medium text-gray-500">
                  Company
                </span>
                <span className="mt-1 block text-base font-medium">
                  Active Orbit INC
                </span>
              </div>

              <div className="rounded-2xl bg-gray-50 px-5 py-4">
                <span className="block text-sm font-medium text-gray-500">
                  Email
                </span>
                <a
                  href="mailto:info@activeorbita.com"
                  className="mt-1 inline-block break-all text-base font-medium underline-offset-4 hover:underline"
                >
                  info@activeorbita.com
                </a>
              </div>

              <div className="rounded-2xl bg-gray-50 px-5 py-4">
                <span className="block text-sm font-medium text-gray-500">
                  Phone
                </span>
                <a
                  href="tel:+17738828507"
                  className="mt-1 inline-block rounded text-base font-medium underline-offset-4 transition hover:text-black hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-900"
                >
                  773-882-8507
                </a>
              </div>

              <div className="rounded-2xl bg-gray-50 px-5 py-4">
                <span className="block text-sm font-medium text-gray-500">
                  Business Focus
                </span>
                <span className="mt-1 block text-base font-medium">
                  Wholesale distribution and global export of motor oils, automotive products, and personal care essentials
                </span>
              </div>
            </div>
            <LocationMap />
          </div>

          <div className="rounded-[2rem] border border-gray-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold">Send an Inquiry</h2>

            {basketInquiry && <p className="mt-4 text-sm text-gray-600">Your product list is included below. Add delivery details or special requirements to the message. <Link href="/quote" className="underline">Edit quote list</Link></p>}

            <form onSubmit={handleSubmit} aria-busy={status.type === "loading"} className="mt-8 space-y-5">
              <div hidden aria-hidden="true">
                <label htmlFor="website">Leave this field empty</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" value={formData.website} onChange={handleChange} />
              </div>
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Full name
                </label>
                <input
                  maxLength={120}
                  autoComplete="name"
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-gray-300 px-4 py-3 outline-none transition focus:border-gray-900"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Email address
                </label>
                <input
                  maxLength={254}
                  autoComplete="email"
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-gray-300 px-4 py-3 outline-none transition focus:border-gray-900"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Company
                </label>
                <input
                  maxLength={200}
                  autoComplete="organization"
                  id="company"
                  name="company"
                  type="text"
                  placeholder="Your company name"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-gray-300 px-4 py-3 outline-none transition focus:border-gray-900"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Message
                </label>
                <textarea
                  maxLength={20000}
                  id="message"
                  name="message"
                  rows={basketInquiry ? 14 : 6}
                  placeholder="Tell us about your request"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-gray-300 px-4 py-3 outline-none transition focus:border-gray-900"
                  required
                />
              </div>

              <p className="text-sm leading-6 text-gray-600">We use these details to respond to your inquiry. Please avoid sending payment details or sensitive personal information. Read our <Link href="/privacy" className="underline underline-offset-4">Privacy Policy</Link> and <Link href="/terms" className="underline underline-offset-4">Site Terms</Link>.</p>

              <button
                type="submit"
                disabled={status.type === "loading"}
                className="rounded-full bg-gray-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status.type === "loading" ? "Sending..." : "Submit Inquiry"}
              </button>

              {status.type !== "idle" && (
                <p
                  role={status.type === "error" ? "alert" : "status"}
                  className={`text-sm ${
                    status.type === "success"
                      ? "text-green-600"
                      : status.type === "error"
                      ? "text-red-600"
                      : "text-gray-600"
                  }`}
                >
                  {status.message}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
