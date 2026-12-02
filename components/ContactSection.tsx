"use client";

import api from "@/server/api";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  Building2,
  ChevronDown,
  Clock,
  Facebook,
  FileCheck2,
  Headphones,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Plane,
  Send,
  ShieldCheck,
  Sparkles,
  Sun,
} from "lucide-react";
import React, { useRef, useState } from "react";
import { toast } from "react-toastify";

/*
  THEME (sky blue + navy)
  Primary   : sky-600 (#0284c7)  | hover: sky-700
  Light     : sky-400 / sky-500  | tints: sky-50, sky-100
  Gradient  : sky-400 -> cyan-300
  Dark navy : #0a2342 (panels)   | darker: #071a33 (hero)
*/

const contactInfo = [
  {
    icon: Phone,
    label: "24/7 Travel Desk",
    value: "+91 72910 00329",
    subtext: "Instant call & WhatsApp support",
    href: "tel:+917291000329",
  },
  {
    icon: Mail,
    label: "Official Email",
    value: "info@dreamskyairways.com",
    subtext: "Replies within 2 business hours",
    href: "mailto:info@dreamskyairways.com",
  },
  {
    icon: MapPin,
    label: "Head Office",
    value: "Dream Sky Airways, A-Block, Sector 63",
    subtext: "Noida, Uttar Pradesh - 201301",
    href: "https://maps.google.com/?q=A-Block+Sector+63+Noida",
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "Mon – Sat: 9:30 AM – 7:30 PM",
    subtext: "Sunday: Emergency Flight Desk Only",
    href: "#",
  },
];

const inquiryPrograms = [
  { id: "general-enquiry", label: "General", icon: MessageSquare },
  { id: "flight-enquiry", label: "Flights", icon: Plane },
  { id: "hotel-enquiry", label: "Hotels", icon: Building2 },
  { id: "holiday-enquiry", label: "Holidays", icon: Sun },
  { id: "visa-enquiry", label: "Visa", icon: FileCheck2 },
];

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/dreamskyairwayspvtltd",
    icon: Facebook,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/dreamskyairways",
    icon: Instagram,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/dream-sky-airways-952379382",
    icon: Linkedin,
  },
];

const faqs = [
  {
    question: "How quickly will I receive a quote for a custom holiday package?",
    answer:
      "Once you submit your enquiry, a dedicated travel specialist will reach out within 2 to 4 business hours with tailored flight and hotel options.",
  },
  {
    question: "Do you provide assistance with urgent visa processing?",
    answer:
      "Yes, we offer end-to-end documentation review, appointment scheduling, and expedited visa guidance for tourist and business travelers.",
  },
  {
    question: "Can I visit your Noida office for face-to-face consultation?",
    answer:
      "Absolutely! You are welcome to visit our office at A-Block, Sector 63, Noida between Monday and Saturday. Calling ahead ensures a specialist is reserved for you.",
  },
];

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    program: "general-enquiry",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = {
      ...formData,
      name: `${firstName} ${lastName}`.trim(),
    };

    try {
      const res = await api.post("/contact/create", payload);

      if (res.data.success) {
        toast.success(res.data.message);
        setFirstName("");
        setLastName("");
        setFormData({
          email: "",
          phone: "",
          program: "general-enquiry",
          message: "",
        });
      } else {
        toast.error(res.data.message);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Something went wrong!");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-sky-50/60">
      {/* 1. TOP HERO BANNER */}
      <div className="relative overflow-hidden bg-[#071a33] pt-20 pb-36 text-white sm:pt-5 sm:pb-44">
        {/* Decorative Background Glows */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-sky-500/25 blur-3xl" />
        <div className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />

        <div ref={ref} className="relative mx-auto max-w-7xl px-4 sm:px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            

            <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Let&apos;s Plan Your Next{" "}
              <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
                Journey Together
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Have questions about flights, luxury holiday packages, or visa assistance? Our travel experts in Noida are ready to craft a seamless experience for you.
            </p>
          </motion.div>

          {/* Trust Highlights Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3"
          >
            <div className="flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5 backdrop-blur-sm">
              <Headphones className="h-5 w-5 text-sky-400" />
              <span className="text-sm font-medium text-slate-200">Dedicated Travel Advisor</span>
            </div>
            <div className="flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5 backdrop-blur-sm">
              <Clock className="h-5 w-5 text-sky-400" />
              <span className="text-sm font-medium text-slate-200">Fast 2-Hour Response</span>
            </div>
            <div className="flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5 backdrop-blur-sm">
              <ShieldCheck className="h-5 w-5 text-sky-400" />
              <span className="text-sm font-medium text-slate-200">100% Transparent Pricing</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 2. MAIN OVERLAPPING CONTACT CONTAINER */}
      <div className="relative z-10 mx-auto -mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[32px] border border-sky-100 bg-white shadow-[0_25px_70px_rgba(7,26,51,0.15)]">
          <div className="grid lg:grid-cols-12">
            {/* LEFT PANEL: DARK INFO SIDEBAR */}
            <div className="flex flex-col justify-between bg-gradient-to-br from-[#0a2342] via-[#0a2342] to-[#071a33] p-8 text-white sm:p-10 lg:col-span-5 lg:p-12">
              <div>
                <h2 className="text-2xl font-bold sm:text-3xl">Contact Information</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Reach out directly via phone, email, or drop by our Sector 63 office for personalized travel planning.
                </p>

                <div className="mt-8 space-y-6">
                  {contactInfo.map(({ icon: Icon, label, value, subtext, href }) => (
                    <div key={label} className="group flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sky-400 transition-colors group-hover:border-sky-400/40 group-hover:bg-sky-500 group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          {label}
                        </p>
                        {href !== "#" ? (
                          <a
                            href={href}
                            target={href.startsWith("http") ? "_blank" : undefined}
                            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="mt-0.5 block text-base font-semibold text-white transition-colors hover:text-sky-300"
                          >
                            {value}
                          </a>
                        ) : (
                          <p className="mt-0.5 text-base font-semibold text-white">{value}</p>
                        )}
                        <p className="mt-0.5 text-xs text-slate-400">{subtext}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Social & Direct CTA */}
              <div className="mt-12 border-t border-white/10 pt-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Connect on Social Media
                </p>
                <div className="mt-4 flex items-center gap-3">
                  {socialLinks.map(({ name, href, icon: Icon }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-sky-400 hover:bg-sky-500 hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT PANEL: EXPANDED INTERACTIVE FORM */}
            <div className="p-8 sm:p-10 lg:col-span-7 lg:p-12">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-[#0a2342] sm:text-3xl">
                  Send Us a Message
                </h3>
                <p className="mt-2 text-sm text-slate-600 sm:text-base">
                  Select a service below and share your travel details with us.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Visual Program Selector */}
                <div>
                  <label className="mb-2.5 block text-sm font-semibold text-slate-700">
                    What can we help you with?
                  </label>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                    {inquiryPrograms.map(({ id, label, icon: Icon }) => {
                      const active = formData.program === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setFormData((prev) => ({ ...prev, program: id }))}
                          className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl border p-3 text-xs font-semibold transition-all ${
                            active
                              ? "border-sky-600 bg-sky-50 text-sky-700 shadow-sm ring-2 ring-sky-600/20"
                              : "border-slate-200 bg-slate-50/70 text-slate-600 hover:border-sky-200 hover:bg-white"
                          }`}
                        >
                          <Icon className={`h-5 w-5 ${active ? "text-sky-600" : "text-slate-500"}`} />
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name Inputs */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      First Name <span className="text-sky-600">*</span>
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="First Name"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      Last Name
                    </label>
                    <input
                      type="text"
                      placeholder="Last Name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100"
                    />
                  </div>
                </div>

                {/* Email & Phone Inputs */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      Email Address <span className="text-sky-600">*</span>
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="email@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, email: e.target.value }))
                      }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      Phone Number <span className="text-sky-600">*</span>
                    </label>
                    <input
                      required
                      type="tel"
                      maxLength={10}
                      placeholder="99999XXXXX"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100"
                    />
                  </div>
                </div>

                {/* Message Input */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Your Travel Plans / Message <span className="text-sky-600">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Mention your destination, travel dates, number of passengers, or any special requests..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, message: e.target.value }))
                    }
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-sky-600 px-6 py-4 text-base font-semibold text-white shadow-lg shadow-sky-600/25 transition-all hover:bg-sky-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <Send className="h-4 w-4" />
                  {isSubmitting ? "Sending Enquiry..." : "Submit Travel Enquiry"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* 3. BOTTOM SECTION: LOCATION MAP & FAQ */}
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Interactive Map Card */}
          <div className="overflow-hidden rounded-3xl border border-sky-100 bg-white p-3 shadow-sm lg:col-span-6">
            <div className="relative h-80 w-full overflow-hidden rounded-2xl bg-slate-200 sm:h-96">
              <iframe
                title="Dream Sky Airways Noida Location"
                src="https://www.google.com/maps?q=A-Block,+Sector+63,+Noida,+Uttar+Pradesh&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 p-4">
              <div>
                <p className="text-sm font-bold text-[#0a2342]">
                  Dream Sky Airways Pvt. Ltd.
                </p>
                <p className="text-xs text-slate-500">
                  A-Block, Sector 63, Noida (Near Electronic City Metro Station)
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=C-Block+Sector+63+Noida"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-[#0a2342] px-4 py-2 text-xs font-semibold text-white transition hover:bg-sky-600"
              >
                Get Directions
              </a>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-600">
              Quick Answers
            </span>
            <h3 className="mt-2 text-2xl font-bold text-[#0a2342] sm:text-3xl">
              Frequently Asked Questions
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Everything you need to know before reaching out to our travel desk.
            </p>

            <div className="mt-6 space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className="overflow-hidden rounded-2xl border border-sky-100 bg-white transition-all"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold text-[#0a2342] hover:text-sky-600"
                    >
                      <span className="text-sm sm:text-base">{faq.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-sky-600" : "text-slate-400"
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="border-t border-sky-50 px-5 pt-3 pb-5 text-sm leading-relaxed text-slate-600">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}