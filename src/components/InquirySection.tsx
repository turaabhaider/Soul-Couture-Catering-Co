import React, { useState } from "react";
import { Mail, MapPin, CheckCircle2, ExternalLink } from "lucide-react";
import { BRAND_INFO, EVENT_TYPES } from "../data/soulCoutureData";
import { FacebookIcon } from "./SocialIcons";

const InquirySection: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    eventType: "",
    eventDate: "",
    eventLocation: "",
    guestCount: "",
    request: "",
    additionalDetails: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [lastMailtoUrl, setLastMailtoUrl] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const buildEmailPayload = () => {
    const subject = `Catering Inquiry: ${
      formData.eventType || "Event"
    } — ${formData.fullName || "Guest"}`;

    const bodyLines = [
      `Full Name: ${formData.fullName}`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone}`,
      `Event Type: ${formData.eventType || "Not specified"}`,
      `Event Date: ${formData.eventDate || "Not specified"}`,
      `Event Location: ${formData.eventLocation || "Not specified"}`,
      `Estimated Guest Count: ${formData.guestCount || "Not specified"}`,
      `Catering or Meal Request: ${formData.request || "Not specified"}`,
      "",
      "Additional Details:",
      formData.additionalDetails || "None",
    ];

    return { subject, body: bodyLines.join("\n") };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { subject, body } = buildEmailPayload();
    const mailtoUrl = `mailto:${BRAND_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setLastMailtoUrl(mailtoUrl);
    setSubmitted(true);
    window.location.href = mailtoUrl;
  };

  const openGmailCompose = () => {
    const { subject, body } = buildEmailPayload();
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      BRAND_INFO.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="py-24 bg-[#FFF5E9]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs uppercase tracking-[0.24em] text-[#B66C50] font-semibold">
              Catering &amp; Meal Inquiries
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#54232F]">
              Let&apos;s Plan Something Delicious.
            </h2>
            <p className="text-sm sm:text-base text-[#35251F]/80 leading-relaxed">
              Tell us about your event, meal needs, or catering plans. Soul
              Couture Catering Co. would love to hear what you&apos;re planning.
            </p>

            <div className="space-y-3 pt-2">
              <a
                href={BRAND_INFO.emailHref}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white border gold-rule hover:border-[#54232F] transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#E8D9C7]/70 text-[#54232F] flex items-center justify-center">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#B66C50] font-bold">
                    Email
                  </p>
                  <p className="text-sm font-semibold text-[#54232F]">
                    {BRAND_INFO.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border gold-rule">
                <div className="w-11 h-11 rounded-xl bg-[#E8D9C7]/70 text-[#54232F] flex items-center justify-center">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#B66C50] font-bold">
                    Location &amp; Service Area
                  </p>
                  <p className="text-sm font-semibold text-[#54232F]">
                    {BRAND_INFO.location} · {BRAND_INFO.serviceArea}
                  </p>
                </div>
              </div>

              <a
                href={BRAND_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#54232F] text-[#FFF5E9] text-sm font-semibold hover:bg-[#B66C50] transition-colors"
              >
                <FacebookIcon size={17} />
                {BRAND_INFO.facebookName}
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[2rem] bg-white border gold-rule shadow-card p-6 sm:p-10">
              {submitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#E8D9C7] text-[#54232F] flex items-center justify-center mx-auto">
                    <CheckCircle2 size={30} />
                  </div>
                  <h3 className="font-serif text-3xl font-semibold text-[#54232F]">
                    Catering Email Draft Prepared
                  </h3>
                  <p className="text-sm text-[#35251F]/80 max-w-md mx-auto">
                    Your inquiry is formatted for{" "}
                    <strong className="text-[#54232F]">
                      {BRAND_INFO.email}
                    </strong>{" "}
                    with no backend required.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    {lastMailtoUrl && (
                      <a
                        href={lastMailtoUrl}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#54232F] text-[#FFF5E9] text-sm font-semibold hover:bg-[#B66C50]"
                      >
                        <Mail size={16} />
                        Open Default Mail App
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={openGmailCompose}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFF5E9] border gold-rule text-[#54232F] text-sm font-semibold hover:bg-[#E8D9C7]"
                    >
                      <ExternalLink size={16} />
                      Open in Gmail
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 px-6 py-2 rounded-full border border-[#54232F]/30 text-xs uppercase tracking-wider font-semibold text-[#54232F]"
                  >
                    Edit / Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#54232F] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl bg-[#FFF5E9] border gold-rule text-sm focus:outline-none focus:border-[#54232F]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#54232F] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#FFF5E9] border gold-rule text-sm focus:outline-none focus:border-[#54232F]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#54232F] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="419-000-0000"
                        className="w-full px-4 py-3 rounded-xl bg-[#FFF5E9] border gold-rule text-sm focus:outline-none focus:border-[#54232F]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#54232F] mb-1.5">
                        Event Type *
                      </label>
                      <select
                        name="eventType"
                        required
                        value={formData.eventType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#FFF5E9] border gold-rule text-sm focus:outline-none focus:border-[#54232F]"
                      >
                        <option value="">Select event type</option>
                        {EVENT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#54232F] mb-1.5">
                        Event Date
                      </label>
                      <input
                        type="date"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#FFF5E9] border gold-rule text-sm focus:outline-none focus:border-[#54232F]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#54232F] mb-1.5">
                        Event Location
                      </label>
                      <input
                        type="text"
                        name="eventLocation"
                        value={formData.eventLocation}
                        onChange={handleChange}
                        placeholder="Toledo, OH / area"
                        className="w-full px-4 py-3 rounded-xl bg-[#FFF5E9] border gold-rule text-sm focus:outline-none focus:border-[#54232F]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#54232F] mb-1.5">
                        Estimated Guests
                      </label>
                      <input
                        type="number"
                        name="guestCount"
                        min={1}
                        value={formData.guestCount}
                        onChange={handleChange}
                        placeholder="e.g. 40"
                        className="w-full px-4 py-3 rounded-xl bg-[#FFF5E9] border gold-rule text-sm focus:outline-none focus:border-[#54232F]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#54232F] mb-1.5">
                      Catering or Meal Request *
                    </label>
                    <input
                      type="text"
                      name="request"
                      required
                      value={formData.request}
                      onChange={handleChange}
                      placeholder="e.g. Jerk Chicken Alfredo, peach cobbler, graduation spread"
                      className="w-full px-4 py-3 rounded-xl bg-[#FFF5E9] border gold-rule text-sm focus:outline-none focus:border-[#54232F]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#54232F] mb-1.5">
                      Additional Details
                    </label>
                    <textarea
                      name="additionalDetails"
                      rows={3}
                      value={formData.additionalDetails}
                      onChange={handleChange}
                      placeholder="Share serving timing, dietary notes, or celebration details..."
                      className="w-full px-4 py-3 rounded-xl bg-[#FFF5E9] border gold-rule text-sm focus:outline-none focus:border-[#54232F] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#54232F] text-[#FFF5E9] text-sm font-semibold hover:bg-[#B66C50] transition-colors shadow-soft"
                  >
                    Send Catering Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InquirySection;