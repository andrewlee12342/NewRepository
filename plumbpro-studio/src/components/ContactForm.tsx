"use client";

import { useState } from "react";

interface ContactFormProps {
  title?: string;
  subtitle?: string;
  fields?: Array<{
    name: string;
    label: string;
    type: "text" | "email" | "tel" | "textarea" | "select";
    placeholder?: string;
    required?: boolean;
    options?: string[];
  }>;
}

const defaultFields: ContactFormProps["fields"] = [
  {
    name: "name",
    label: "Full Name",
    type: "text",
    placeholder: "John Smith",
    required: true,
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "john@example.com",
    required: true,
  },
  {
    name: "phone",
    label: "Phone",
    type: "tel",
    placeholder: "(555) 123-4567",
  },
  {
    name: "message",
    label: "Tell us about your project",
    type: "textarea",
    placeholder: "I need a website for my plumbing company...",
    required: true,
  },
];

export default function ContactForm({
  title = "Get Your Free Quote",
  subtitle = "Fill out the form below and we'll get back to you within 24 hours.",
  fields = defaultFields,
}: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // In production, this would POST to an API route
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <section id="contact" className="py-20 bg-brand-gray">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <div className="rounded-2xl bg-white p-12 shadow-sm border border-gray-100">
            <div className="text-5xl mb-4">&#9989;</div>
            <h3 className="text-2xl font-bold text-brand-dark">
              Thank You!
            </h3>
            <p className="mt-2 text-gray-600">
              We received your request and will contact you within 24 hours.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-20 bg-brand-gray">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-4 text-lg text-gray-600">{subtitle}</p>
          )}
        </div>
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white p-8 shadow-sm border border-gray-100 space-y-6"
        >
          {fields?.map((field) => (
            <div key={field.name}>
              <label
                htmlFor={field.name}
                className="block text-sm font-medium text-brand-dark mb-2"
              >
                {field.label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </label>
              {field.type === "textarea" ? (
                <textarea
                  id={field.name}
                  name={field.name}
                  rows={4}
                  placeholder={field.placeholder}
                  required={field.required}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-brand-dark placeholder:text-gray-400 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue focus:outline-none"
                />
              ) : field.type === "select" ? (
                <select
                  id={field.name}
                  name={field.name}
                  required={field.required}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-brand-dark focus:border-brand-blue focus:ring-1 focus:ring-brand-blue focus:outline-none"
                >
                  <option value="">Select...</option>
                  {field.options?.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  required={field.required}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-brand-dark placeholder:text-gray-400 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue focus:outline-none"
                />
              )}
            </div>
          ))}
          <button
            type="submit"
            className="w-full rounded-lg bg-brand-orange px-6 py-4 text-base font-semibold text-white hover:bg-brand-orange-light transition-colors"
          >
            Send My Request
          </button>
        </form>
      </div>
    </section>
  );
}
