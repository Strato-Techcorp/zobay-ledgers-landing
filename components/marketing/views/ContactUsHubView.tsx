"use client";

import React, { useState } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import TerracottaCtaBanner from "../TerracottaCtaBanner";
import TrustSecuritySection from "../TrustSecuritySection";

interface ContactUsHubViewProps {
  onNavigate: (page: string, sec?: string) => void;
}

const CONTACT = {
  email: "support.ledgers@zobay.in",
  phone: "+91 98450 66216",
  hours: "Mon – Sat, 9 AM – 6 PM IST",
  office: "Zobay HQ, Bengaluru, India",
};

const TOPICS = [
  "GST invoicing",
  "E-way bills",
  "Inventory",
  "Party ledgers",
  "Moving from Tally / Excel",
  "Other",
] as const;

const SOCIALS = [
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

type FormErrors = Partial<Record<"name" | "email" | "company" | "phone" | "gstin" | "other", string>>;

export default function ContactUsHubView({ onNavigate }: ContactUsHubViewProps) {
  const [selectedTopics, setSelectedTopics] = useState<string[]>(["GST invoicing"]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const showOther = selectedTopics.includes("Other");

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((item) => item !== topic) : [...prev, topic]
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const values = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      company: String(formData.get("company") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      gstin: String(formData.get("gstin") ?? ""),
      other: String(formData.get("other") ?? ""),
    };

    const nextErrors: FormErrors = {};
    if (!values.name.trim()) nextErrors.name = "Please enter your name";
    if (!/^\S+@\S+\.\S+$/.test(values.email)) nextErrors.email = "Enter a valid work email";
    if (!values.company.trim()) nextErrors.company = "Please enter your business name";
    if (!/^[6-9]\d{9}$/.test(values.phone.replace(/\D/g, "").slice(-10))) {
      nextErrors.phone = "Enter a 10-digit mobile number";
    }
    if (
      values.gstin.trim() &&
      !/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/i.test(values.gstin.trim())
    ) {
      nextErrors.gstin = "This GSTIN doesn't look right";
    }
    if (showOther && !values.other.trim()) {
      nextErrors.other = "Tell us what else you need";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setStatus("sent");
    } catch {
      setStatus("idle");
    }
  };

  const contactItems = [
    {
      icon: <Mail strokeWidth={1.7} />,
      label: "Email",
      value: CONTACT.email,
      href: `mailto:${CONTACT.email}`,
    },
    {
      icon: <Phone strokeWidth={1.7} />,
      label: "Phone",
      value: CONTACT.phone,
      href: `tel:${CONTACT.phone.replace(/\s/g, "")}`,
    },
    {
      icon: <Clock strokeWidth={1.7} />,
      label: "Support hours",
      value: CONTACT.hours,
    },
    {
      icon: <MapPin strokeWidth={1.7} />,
      label: "Office",
      value: CONTACT.office,
    },
  ] as const;

  const renderInputField = (
    name: keyof FormErrors,
    label: string,
    inputProps: React.InputHTMLAttributes<HTMLInputElement>,
    required = true
  ) => (
    <div className="zl-field" data-error={Boolean(errors[name])}>
      <label htmlFor={`zl-${name}`}>
        {label}
        {required ? <em>*</em> : <i> (optional)</i>}
      </label>
      <div className="zl-input">
        <input id={`zl-${name}`} name={name} {...inputProps} />
      </div>
      {errors[name] && <span className="zl-err">{errors[name]}</span>}
    </div>
  );

  return (
    <div className="contact-hub-view bg-white text-[#0F2B5E]">
      <section className="zl-page" id="s-contact" aria-labelledby="h-contact-us">
        <div className="container-x">
          <div className="zl-wrap">
            <div className="zl-info">
              <h1 id="h-contact-us">Get in touch</h1>
              <p className="zl-intro">
                Questions about GST invoicing, e-way bills, inventory or moving your books from
                Tally or Excel? Our team is here to help you get set up.
              </p>
              <ul className="zl-list">
                {contactItems.map((item) => (
                  <li key={item.label}>
                    <span className="zl-ico">{item.icon}</span>
                    <div>
                      <small>{item.label}</small>
                      {"href" in item ? (
                        <a href={item.href}>{item.value}</a>
                      ) : (
                        <span>{item.value}</span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              <div className="zl-social-block">
                <h2>Stay connected</h2>
                <div className="zl-socials">
                  {SOCIALS.map((social) => (
                    <a key={social.label} href={social.href} aria-label={social.label}>
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {status === "sent" ? (
              <div className="zl-card zl-card--done">
                <div className="zl-done-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </div>
                <h2>Message sent</h2>
                <p>
                  Thanks for reaching out. The Zobay Ledgers team will get back to you within one
                  working day.
                </p>
                <button
                  type="button"
                  className="zl-btn zl-btn--ghost"
                  onClick={() => setStatus("idle")}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <div className="zl-card">
                <h2>Contact sales</h2>
                <p className="zl-card-sub">
                  Fill out the form and we&apos;ll set up a walkthrough on your own invoices.
                </p>
                <form className="zl-grid" onSubmit={handleSubmit} noValidate>
                  {renderInputField("name", "Full name", {
                    placeholder: "Aarav Sharma",
                    autoComplete: "name",
                  })}
                  {renderInputField("email", "Work email", {
                    type: "email",
                    placeholder: "aarav@company.com",
                    autoComplete: "email",
                  })}
                  {renderInputField("company", "Business name", {
                    placeholder: "Sharma Traders",
                    autoComplete: "organization",
                  })}
                  {renderInputField("phone", "Phone number", {
                    type: "tel",
                    inputMode: "numeric",
                    placeholder: "10-digit mobile number",
                    autoComplete: "tel",
                  })}
                  {renderInputField(
                    "gstin",
                    "GSTIN",
                    {
                      placeholder: "29ABCDE1234F1Z5",
                      style: { textTransform: "uppercase" },
                    },
                    false
                  )}

                  <div className="zl-field">
                    <label htmlFor="zl-volume">Invoices per month</label>
                    <div className="zl-input">
                      <select id="zl-volume" name="volume" defaultValue="100-500">
                        <option value="<100">Under 100</option>
                        <option value="100-500">100 – 500</option>
                        <option value="500-2000">500 – 2,000</option>
                        <option value="2000+">2,000+</option>
                      </select>
                    </div>
                  </div>

                  <div className="zl-field zl-full">
                    <span className="zl-label">What do you want to sort out?</span>
                    <div className="zl-pills">
                      {TOPICS.map((topic) => (
                        <button
                          key={topic}
                          type="button"
                          className="zl-pill"
                          aria-pressed={selectedTopics.includes(topic)}
                          onClick={() => toggleTopic(topic)}
                        >
                          {topic}
                        </button>
                      ))}
                    </div>
                  </div>

                  {showOther && (
                    <div className="zl-full">
                      {renderInputField("other", "Other — what do you need?", {
                        placeholder: "e.g. TDS, payroll, multi-branch billing",
                        autoFocus: true,
                      })}
                    </div>
                  )}

                  <div className="zl-field zl-full">
                    <label htmlFor="zl-message">
                      Tell us about your business <i>(optional)</i>
                    </label>
                    <div className="zl-input zl-input--area">
                      <textarea
                        id="zl-message"
                        name="message"
                        rows={2}
                        placeholder="Current billing software, number of branches, warehouses, or anything else…"
                      />
                    </div>
                  </div>

                  <button
                    className="zl-btn zl-full"
                    type="submit"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? "Sending…" : "Send message"}
                  </button>
                </form>

                <div className="zl-card-foot">
                  <span>
                    Prefer email? <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                  </span>
                  <span>We reply within 1 working day</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <TrustSecuritySection />

      <TerracottaCtaBanner onNavigate={onNavigate} />
    </div>
  );
}
