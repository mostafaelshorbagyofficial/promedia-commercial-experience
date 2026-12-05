"use client";

import React, { useState } from "react";
import {
  Send,
  Phone,
  Mail,
  CheckCircle2,
  AlertCircle,
  MapPin,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { COMPANY_INFO } from "@/data/company";
import { WhatsAppIcon } from "./SocialBrandIcons";

interface FormState {
  company: string;
  contactPerson: string;
  email: string;
  phone: string;
  service: string;
  description: string;
}

const INITIAL_FORM: FormState = {
  company: "",
  contactPerson: "",
  email: "",
  phone: "",
  service: "",
  description: "",
};

const SERVICE_OPTIONS = [
  {
    value: "Advertising & Marketing Campaign",
    label: { en: "Advertising & Digital Marketing Campaign", ar: "حملة إعلانية وتسويق رقمي" },
  },
  {
    value: "Video & Commercial Production",
    label: { en: "Video & Commercial Film Production", ar: "إنتاج فيديو وأفلام إعلانية" },
  },
  {
    value: "TV / Digital Show & 4K Podcast",
    label: { en: "TV / Digital Show or 4K Podcast", ar: "برنامج رقمي / تلفزيوني أو بودكاست 4K" },
  },
  {
    value: "Influencer Marketing & Brand Collaboration",
    label: { en: "Influencer Marketing & Brand Collaboration", ar: "التسويق عبر المؤثرين وشراكة علامة" },
  },
  {
    value: "Personal Branding & Executive Media",
    label: { en: "Personal Branding & Executive Presence", ar: "بناء العلامة الشخصية والظهور الإعلامي" },
  },
  {
    value: "Marketing Partnership / Show Sponsorship",
    label: { en: "Show Sponsorship & Marketing Partnership", ar: "رعاية برنامج وشراكة تسويقية" },
  },
];

export function ContactSection() {
  const { locale, t } = useLanguage();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    status: "idle" | "delivered" | "unconfigured" | "error";
    message: string;
  }>({ status: "idle", message: "" });

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.company.trim().length < 2) {
      next.company =
        locale === "ar"
          ? "يرجى إدخال اسم الشركة أو العلامة التجارية"
          : "Please enter your company or brand name.";
    }
    if (form.contactPerson.trim().length < 2) {
      next.contactPerson =
        locale === "ar"
          ? "يرجى إدخال اسم مسؤول التواصل"
          : "Please enter the contact person's name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email =
        locale === "ar"
          ? "يرجى إدخال بريد إلكتروني صحيح"
          : "Please enter a valid work email address.";
    }
    if (form.phone.trim().length < 7) {
      next.phone =
        locale === "ar"
          ? "يرجى إدخال رقم هاتف صحيح"
          : "Please enter a valid phone number.";
    }
    if (!form.service) {
      next.service =
        locale === "ar"
          ? "يرجى اختيار الخدمة المطلوبة"
          : "Please select a required service.";
    }
    if (form.description.trim().length < 15) {
      next.description =
        locale === "ar"
          ? "يرجى كتابة نبذة لا تقل عن ١٥ حرفًا حول المشروع"
          : "Please share at least 15 characters about your campaign or production needs.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildDirectDispatchText = () =>
    encodeURIComponent(
      `ProMedia Commercial Inquiry\nCompany: ${form.company}\nContact: ${form.contactPerson}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${form.service}\nBrief: ${form.description}`
    );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setResult({ status: "idle", message: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, locale }),
      });

      const data = await res.json();

      if (res.ok && data.delivered) {
        setResult({
          status: "delivered",
          message:
            locale === "ar"
              ? "تم استلام طلبك بنجاح وإرساله إلى فريق بروميديا التجاري."
              : "Your commercial brief has been delivered to ProMedia's team.",
        });
        setForm(INITIAL_FORM);
      } else if (res.status === 202 && data.configured === false) {
        setResult({
          status: "unconfigured",
          message:
            locale === "ar"
              ? "تم التحقق من بيانات طلبك بنجاح. خدمة الإرسال التلقائي عبر البريد غير مُفعّلة في هذه البيئة بعد — يمكنك إرسال الملخص فورًا عبر واتساب الرسمي أو البريد الإلكتروني أدناه."
              : "Your brief passed validation, but automated server email delivery (RESEND_API_KEY / CONTACT_WEBHOOK_URL) is not yet configured in this environment. Send your brief immediately via official WhatsApp or Email below.",
        });
      } else {
        setResult({
          status: "error",
          message:
            data.message ||
            (locale === "ar"
              ? "حدث خطأ أثناء الإرسال. يرجى التواصل عبر واتساب أو البريد الإلكتروني مباشرة."
              : "Delivery failed. Please reach ProMedia directly via WhatsApp or Email."),
        });
      }
    } catch {
      setResult({
        status: "error",
        message:
          locale === "ar"
            ? "تعذر الاتصال بالخادم. يمكنك التواصل مباشرة عبر واتساب أو البريد الإلكتروني."
            : "Network error. Please dispatch your inquiry via WhatsApp or Email below.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-gradient-to-b from-[#F8FAFC] to-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left 5 Columns: Commercial Conversion Pitch */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.18em] text-[#E24A4A] uppercase">
              {locale === "ar" ? "٠٨ / مكتب الشراكات التجارية" : "08 / COMMERCIAL PARTNERSHIP DESK"}
            </p>
            <h2 className="editorial-title mt-3 text-4xl font-extrabold text-slate-950 sm:text-5xl">
              {locale === "ar"
                ? "لنصنع معًا حملتك الكبرى القادمة."
                : "LET'S BUILD YOUR NEXT BIG CAMPAIGN."}
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
              {locale === "ar"
                ? "تواصل مع فريق بروميديا لمناقشة الحملات الإعلانية، الإنتاج المرئي، التعاون مع المؤثرين، أو الشراكات التسويقية لعلامتك التجارية."
                : "Speak directly with ProMedia about advertising campaigns, commercial video production, influencer collaborations, or show sponsorships."}
            </p>

            {/* Direct Business Channels with Official WhatsApp App Logo */}
            <div className="mt-9 space-y-3">
              <a
                href={COMPANY_INFO.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl bg-white p-4 text-sm text-slate-900 shadow-xs transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366]/12 text-[#25D366]">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.08em] text-slate-500 uppercase">
                    {locale === "ar" ? "واتساب الأعمال الرسمي" : "Official Business WhatsApp"}
                  </p>
                  <p dir="ltr" className="font-bold text-slate-950">
                    {COMPANY_INFO.contact.whatsappDisplay}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.contact.primaryEmail}`}
                className="flex items-center gap-4 rounded-2xl bg-white p-4 text-sm text-slate-900 shadow-xs transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E24A4A]/10 text-[#E24A4A]">
                  <Mail className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.08em] text-slate-500 uppercase">
                    {locale === "ar" ? "البريد الإلكتروني التجاري" : "Commercial Email"}
                  </p>
                  <p dir="ltr" className="font-bold text-slate-950">
                    {COMPANY_INFO.contact.primaryEmail} · {COMPANY_INFO.contact.studioEmail}
                  </p>
                </div>
              </a>

              <a
                href={COMPANY_INFO.contact.egyptPhoneHref}
                className="flex items-center gap-4 rounded-2xl bg-white p-4 text-sm text-slate-900 shadow-xs transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700">
                  <Phone className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.08em] text-slate-500 uppercase">
                    {locale === "ar" ? "الهاتف المباشر (مصر · فرنسا)" : "Direct Phone (Egypt · France)"}
                  </p>
                  <p dir="ltr" className="font-bold text-slate-950">
                    {COMPANY_INFO.contact.egyptPhone} · {COMPANY_INFO.contact.francePhone}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3 px-2 pt-2 text-sm text-slate-500">
                <MapPin className="h-4 w-4 shrink-0 text-[#E24A4A]" strokeWidth={1.75} />
                <span className="font-medium">{t(COMPANY_INFO.bases)}</span>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Smooth Rounded Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl bg-white p-6 shadow-xl shadow-slate-900/[0.04] sm:p-10"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="company"
                    className="block text-xs font-bold tracking-[0.06em] text-slate-700 uppercase"
                  >
                    {locale === "ar" ? "الشركة / العلامة التجارية *" : "Company / Brand Name *"}
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    required
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder={locale === "ar" ? "اسم شركتك أو علامتك" : "Your Company or Brand"}
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-950 placeholder-slate-400 transition-all duration-200 focus:border-[#E24A4A] focus:bg-white focus:ring-4 focus:ring-[#E24A4A]/10 focus:outline-none"
                  />
                  {errors.company && (
                    <p className="mt-1.5 text-xs font-medium text-[#E24A4A]">{errors.company}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contactPerson"
                    className="block text-xs font-bold tracking-[0.06em] text-slate-700 uppercase"
                  >
                    {locale === "ar" ? "مسؤول التواصل *" : "Contact Person *"}
                  </label>
                  <input
                    id="contactPerson"
                    name="contactPerson"
                    type="text"
                    required
                    value={form.contactPerson}
                    onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
                    placeholder={locale === "ar" ? "الاسم الكامل والمنصب" : "Full Name & Role"}
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-950 placeholder-slate-400 transition-all duration-200 focus:border-[#E24A4A] focus:bg-white focus:ring-4 focus:ring-[#E24A4A]/10 focus:outline-none"
                  />
                  {errors.contactPerson && (
                    <p className="mt-1.5 text-xs font-medium text-[#E24A4A]">
                      {errors.contactPerson}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-bold tracking-[0.06em] text-slate-700 uppercase"
                  >
                    {locale === "ar" ? "البريد الإلكتروني *" : "Email Address *"}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    dir="ltr"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@company.com"
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-950 placeholder-slate-400 transition-all duration-200 focus:border-[#E24A4A] focus:bg-white focus:ring-4 focus:ring-[#E24A4A]/10 focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-[#E24A4A]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-bold tracking-[0.06em] text-slate-700 uppercase"
                  >
                    {locale === "ar" ? "رقم الهاتف *" : "Phone Number *"}
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    dir="ltr"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+20 1XX XXX XXXX"
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-950 placeholder-slate-400 transition-all duration-200 focus:border-[#E24A4A] focus:bg-white focus:ring-4 focus:ring-[#E24A4A]/10 focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs font-medium text-[#E24A4A]">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="service"
                  className="block text-xs font-bold tracking-[0.06em] text-slate-700 uppercase"
                >
                  {locale === "ar" ? "الخدمة المطلوبة *" : "Required Service *"}
                </label>
                <select
                  id="service"
                  name="service"
                  required
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-950 transition-all duration-200 focus:border-[#E24A4A] focus:bg-white focus:ring-4 focus:ring-[#E24A4A]/10 focus:outline-none"
                >
                  <option value="">
                    {locale === "ar" ? "اختر الخدمة..." : "Select a commercial service..."}
                  </option>
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {t(opt.label)}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p className="mt-1.5 text-xs font-medium text-[#E24A4A]">{errors.service}</p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="description"
                  className="block text-xs font-bold tracking-[0.06em] text-slate-700 uppercase"
                >
                  {locale === "ar" ? "تفاصيل المشروع أو الحملة *" : "Project Description *"}
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder={
                    locale === "ar"
                      ? "شاركنا أهداف الحملة، السوق المستهدف، والجدول الزمني المتوقع..."
                      : "Share your campaign objectives, target market, timeline, and production scope..."
                  }
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-950 placeholder-slate-400 transition-all duration-200 focus:border-[#E24A4A] focus:bg-white focus:ring-4 focus:ring-[#E24A4A]/10 focus:outline-none"
                />
                {errors.description && (
                  <p className="mt-1.5 text-xs font-medium text-[#E24A4A]">
                    {errors.description}
                  </p>
                )}
              </div>

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-[#E24A4A] px-6 py-3.5 text-xs font-bold tracking-[0.1em] text-white uppercase shadow-md shadow-[#E24A4A]/20 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#C93B3B] hover:shadow-lg hover:shadow-[#E24A4A]/25 disabled:opacity-60"
                >
                  <Send className="h-4 w-4 rtl:-scale-x-100" strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    {submitting
                      ? locale === "ar"
                        ? "جارٍ الإرسال..."
                        : "Submitting Brief..."
                      : locale === "ar"
                        ? "إرسال طلب التعاون التجاري"
                        : "Submit Commercial Inquiry"}
                  </span>
                </button>
              </div>

              {result.status === "delivered" && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-2xl bg-emerald-50 p-4 text-xs font-medium text-emerald-900"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" strokeWidth={1.75} />
                  <p>{result.message}</p>
                </div>
              )}

              {(result.status === "unconfigured" || result.status === "error") && (
                <div
                  role="alert"
                  className="mt-5 rounded-2xl bg-slate-50 p-5 text-xs text-slate-700"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E24A4A]" strokeWidth={1.75} />
                    <p className="leading-relaxed font-medium">{result.message}</p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={`${COMPANY_INFO.contact.whatsappHref}?text=${buildDirectDispatchText()}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#25D366] px-5 py-2 text-xs font-bold text-white shadow-xs transition-all duration-200 hover:brightness-95"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>
                        {locale === "ar"
                          ? "إرسال الملخص عبر واتساب"
                          : "Send Brief via WhatsApp"}
                      </span>
                    </a>
                    <a
                      href={`mailto:${COMPANY_INFO.contact.primaryEmail}?subject=${encodeURIComponent(
                        `[ProMedia Inquiry] ${form.company || "Brand Inquiry"}`
                      )}&body=${buildDirectDispatchText()}`}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2 text-xs font-bold text-slate-900 transition-colors hover:bg-slate-100"
                    >
                      <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>
                        {locale === "ar" ? "إرسال عبر البريد الإلكتروني" : "Open in Email Client"}
                      </span>
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
