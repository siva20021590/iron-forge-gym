import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { Section } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${brand.name} — address, phone, email and general enquiries.`,
};

export default function ContactPage() {
  return (
    <SiteShell>
      <section className="bg-iron-900 py-20 text-white">
        <div className="container-wide">
          <p className="chip-brand">Contact</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold uppercase leading-tight sm:text-6xl">
            Questions? We&apos;re here.
          </h1>
          <p className="mt-5 max-w-2xl text-iron-300">
            The front desk is staffed during all opening hours. For anything
            else — corporate plans, press, personal training — drop a message
            below.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <ContactForm />
          <div className="space-y-4">
            <div className="card">
              <h2 className="font-display text-lg uppercase tracking-wide text-iron-900">
                The details
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-iron-700">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                  <span>{brand.address}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                  <span>
                    <a href={`tel:${brand.phone}`} className="text-brand-600">
                      {brand.phone}
                    </a>
                    {" · WhatsApp "}
                    <a
                      href={`https://wa.me/${brand.whatsapp.replace(/[^0-9]/g, "")}`}
                      className="text-brand-600"
                    >
                      {brand.whatsapp}
                    </a>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                  <a href={`mailto:${brand.email}`} className="text-brand-600">
                    {brand.email}
                  </a>
                </li>
              </ul>
              <div className="mt-6 border-t border-iron-100 pt-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-iron-500">
                  Opening hours
                </p>
                <ul className="mt-2 space-y-1 text-sm text-iron-700">
                  {brand.hours.map((h) => (
                    <li key={h.days}>
                      <span className="font-medium text-iron-900">{h.days}</span>
                      : {h.time}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="card bg-iron-900 text-iron-100">
              <h2 className="font-display text-lg uppercase tracking-wide text-white">
                Corporate plans?
              </h2>
              <p className="mt-2 text-sm text-iron-300">
                Teams of 10+ get tiered pricing, on-site assessment days and
                quarterly wellness reports. Pick{" "}
                <span className="font-semibold text-white">Corporate / team plan</span>
                {" "}as the topic on the left.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </SiteShell>
  );
}
