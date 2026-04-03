import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact AcePlumb - Get a Free Estimate",
  description:
    "Contact AcePlumb for a free plumbing estimate. Available 24/7 for emergencies. Call (555) 987-6543 or fill out our online form.",
};

export default function ContactPage() {
  return (
    <>
      <section className="py-20 bg-gradient-to-br from-brand-blue to-brand-blue-light text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-6 text-lg text-white/80 max-w-2xl">
            Need a plumber? We&apos;re here to help. Call us directly or fill
            out the form below for a free estimate.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            <div className="rounded-2xl bg-brand-gray p-8 border border-gray-100 text-center">
              <div className="text-3xl mb-3">📞</div>
              <h3 className="font-semibold text-brand-dark">Call Us</h3>
              <a
                href="tel:5559876543"
                className="mt-2 block text-xl font-bold text-brand-orange hover:text-brand-orange-light"
              >
                (555) 987-6543
              </a>
              <p className="mt-1 text-sm text-gray-500">Available 24/7</p>
            </div>
            <div className="rounded-2xl bg-brand-gray p-8 border border-gray-100 text-center">
              <div className="text-3xl mb-3">📧</div>
              <h3 className="font-semibold text-brand-dark">Email Us</h3>
              <a
                href="mailto:info@aceplumb.com"
                className="mt-2 block text-brand-orange hover:text-brand-orange-light font-medium"
              >
                info@aceplumb.com
              </a>
              <p className="mt-1 text-sm text-gray-500">
                Response within 2 hours
              </p>
            </div>
            <div className="rounded-2xl bg-brand-gray p-8 border border-gray-100 text-center">
              <div className="text-3xl mb-3">📍</div>
              <h3 className="font-semibold text-brand-dark">Visit Us</h3>
              <p className="mt-2 text-gray-600">123 Main Street</p>
              <p className="text-gray-600">[City], [State] [ZIP]</p>
              <p className="mt-1 text-sm text-gray-500">Mon-Fri 7AM-6PM</p>
            </div>
          </div>
        </div>
      </section>

      <ContactForm
        title="Request a Free Estimate"
        subtitle="Tell us about your plumbing needs and we'll get back to you within 30 minutes during business hours."
        fields={[
          {
            name: "name",
            label: "Your Name",
            type: "text",
            placeholder: "John Smith",
            required: true,
          },
          {
            name: "phone",
            label: "Phone Number",
            type: "tel",
            placeholder: "(555) 123-4567",
            required: true,
          },
          {
            name: "email",
            label: "Email",
            type: "email",
            placeholder: "john@example.com",
          },
          {
            name: "address",
            label: "Service Address",
            type: "text",
            placeholder: "123 Main St, City, State",
          },
          {
            name: "service",
            label: "Service Needed",
            type: "select",
            required: true,
            options: [
              "General Repair",
              "Drain Cleaning",
              "Water Heater",
              "Bathroom/Kitchen Remodel",
              "Emergency Service",
              "New Construction",
              "Commercial Plumbing",
              "Other",
            ],
          },
          {
            name: "urgency",
            label: "How Urgent?",
            type: "select",
            options: [
              "Emergency — need help now",
              "Within 24 hours",
              "This week",
              "Just getting a quote",
            ],
          },
          {
            name: "message",
            label: "Describe Your Issue",
            type: "textarea",
            placeholder:
              "Tell us what's going on so we can come prepared...",
          },
        ]}
      />
    </>
  );
}
