import React, { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { PageHero } from '../components/ui/PageHero';
import { SeoHead } from '../components/seo/SeoHead';
import { siteConfig } from '../config/siteConfig';
import { EnquiryPath } from '../types';
import {
  buildWhatsAppEnquiryUrl,
  sendEnquiryViaWhatsApp,
  submitEnquiry,
} from '../services/enquiryService';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function ContactPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  useScrollReveal(pageRef);

  const [enquiryPath, setEnquiryPath] = useState<EnquiryPath>('business-problem');
  const [name, setName] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [description, setDescription] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [assistanceType, setAssistanceType] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;

    setError('');
    setSuccess('');
    setWhatsappUrl('');

    if (!name.trim() || !businessEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail.trim())) {
      setError('Please enter your name and a valid business email.');
      return;
    }
    if (!description.trim()) {
      setError('Please share a brief description of your enquiry.');
      return;
    }

    const payload = {
      enquiryPath,
      name,
      businessEmail,
      description,
      businessName,
      businessType,
      assistanceType,
      honeypot,
    };

    setSubmitting(true);
    try {
      const waResult = sendEnquiryViaWhatsApp(payload);
      if (siteConfig.enquiryEndpoint) {
        await submitEnquiry(payload);
      }
      setWhatsappUrl(waResult.url || buildWhatsAppEnquiryUrl(payload));
      setSuccess(waResult.message);
    } catch {
      const fallbackUrl = buildWhatsAppEnquiryUrl(payload);
      setWhatsappUrl(fallbackUrl);
      setSuccess(
        `Your WhatsApp enquiry is ready for ${siteConfig.contact.whatsapp}. Click below to send directly.`
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div ref={pageRef}>
      <SeoHead
        title="Contact LaunchLink | Start a Conversation"
        description="Send your enquiry directly via WhatsApp or email. No finished spec required."
        path="/contact"
      />

      <PageHero
        index="09"
        eyebrow="CONTACT"
        title="Start a Conversation."
        description="Share your operational challenge or product idea—your enquiry routes directly to our WhatsApp."
      />

      <Section theme="light">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7" data-reveal>
            {success ? (
              <Card theme="light" className="border-[#2938E8]/35 bg-[#2938E8]/[0.04]">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#2938E8]">
                  WHATSAPP DIRECT // READY
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[#111110]">
                  Enquiry Ready on WhatsApp
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#575652]">{success}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-[2px] bg-[#2938E8] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1E2BD1]"
                    >
                      Send on WhatsApp ({siteConfig.contact.whatsapp})
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  <Button
                    type="button"
                    variant="secondary-light"
                    onClick={() => {
                      setSuccess('');
                      setWhatsappUrl('');
                    }}
                  >
                    New Enquiry
                  </Button>
                </div>
              </Card>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5 rounded-[2px] border border-black/15 bg-light-primary p-6 md:p-8"
              >
                <div>
                  <label className="block text-sm font-medium text-[#111110] mb-2">
                    Topic
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      ['business-problem', 'Business Problem'],
                      ['software-development', 'Software Development'],
                      ['startup-product', 'Startup / Product MVP'],
                      ['general', 'General Enquiry'],
                    ].map(([val, label]) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setEnquiryPath(val as EnquiryPath)}
                        className={`rounded-[2px] border px-3.5 py-2.5 text-left text-sm font-medium min-h-[44px] transition-colors ${
                          enquiryPath === val
                            ? 'border-[#2938E8] bg-[#2938E8] text-white'
                            : 'border-black/15 bg-light-secondary/60 text-[#575652] hover:border-black/35 hover:text-[#111110]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <input
                  type="text"
                  name="website"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[#111110]">
                      Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-[2px] border border-black/20 bg-light-secondary/50 px-4 py-3 text-sm text-[#111110] min-h-[48px] focus:border-[#2938E8] focus:bg-light-primary focus:outline-none focus:ring-1 focus:ring-[#2938E8]"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#111110]">
                      Business Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={businessEmail}
                      onChange={(e) => setBusinessEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-[2px] border border-black/20 bg-light-secondary/50 px-4 py-3 text-sm text-[#111110] min-h-[48px] focus:border-[#2938E8] focus:bg-light-primary focus:outline-none focus:ring-1 focus:ring-[#2938E8]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-[#111110]">
                    Enquiry Summary *
                  </label>
                  <textarea
                    id="description"
                    rows={4}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Briefly describe what you want to solve or build..."
                    className="mt-1.5 w-full rounded-[2px] border border-black/20 bg-light-secondary/50 px-4 py-3 text-sm text-[#111110] focus:border-[#2938E8] focus:bg-light-primary focus:outline-none focus:ring-1 focus:ring-[#2938E8]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="businessName" className="block text-sm font-medium text-[#111110]">
                      Company
                    </label>
                    <input
                      id="businessName"
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Optional"
                      className="mt-1.5 w-full rounded-[2px] border border-black/20 bg-light-secondary/50 px-4 py-3 text-sm text-[#111110] min-h-[48px] focus:border-[#2938E8] focus:bg-light-primary focus:outline-none focus:ring-1 focus:ring-[#2938E8]"
                    />
                  </div>
                  <div>
                    <label htmlFor="businessType" className="block text-sm font-medium text-[#111110]">
                      Sector
                    </label>
                    <select
                      id="businessType"
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      className="mt-1.5 w-full rounded-[2px] border border-black/20 bg-light-secondary/50 px-4 py-3 text-sm text-[#111110] min-h-[48px] focus:border-[#2938E8] focus:bg-light-primary focus:outline-none focus:ring-1 focus:ring-[#2938E8]"
                    >
                      <option value="">Optional...</option>
                      <option value="Manufacturing">Manufacturing</option>
                      <option value="Distribution / Wholesale">Distribution / Wholesale</option>
                      <option value="Retail">Retail</option>
                      <option value="SME / Services">SME / Services</option>
                      <option value="Startup">Startup</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="assistanceType" className="block text-sm font-medium text-[#111110]">
                      Need
                    </label>
                    <select
                      id="assistanceType"
                      value={assistanceType}
                      onChange={(e) => setAssistanceType(e.target.value)}
                      className="mt-1.5 w-full rounded-[2px] border border-black/20 bg-light-secondary/50 px-4 py-3 text-sm text-[#111110] min-h-[48px] focus:border-[#2938E8] focus:bg-light-primary focus:outline-none focus:ring-1 focus:ring-[#2938E8]"
                    >
                      <option value="">Optional...</option>
                      <option value="Business Process Analysis">Process Analysis</option>
                      <option value="Custom Software">Custom Software</option>
                      <option value="SaaS / MVP Development">SaaS / MVP</option>
                      <option value="System Integration">System Integration</option>
                      <option value="Product Enquiry">Product Enquiry</option>
                    </select>
                  </div>
                </div>

                {error && (
                  <p role="alert" className="rounded-[2px] bg-red-50 border border-red-300 p-3 text-sm text-red-800">
                    {error}
                  </p>
                )}

                <Button type="submit" disabled={submitting} variant="primary" arrow className="w-full sm:w-auto">
                  {submitting ? 'Opening WhatsApp...' : 'Send Enquiry via WhatsApp'}
                </Button>

                <p className="text-xs text-[#575652]">
                  Sends directly to LaunchLink WhatsApp ({siteConfig.contact.whatsapp}). No obligation.
                </p>
              </form>
            )}
          </div>

          <div className="lg:col-span-5" data-reveal>
            <div className="rounded-[2px] border border-white/15 bg-dark-card p-7 md:p-8 text-[#F2F0EA]">
              <p
                data-scramble-enter
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9A9891]"
              >
                DIRECT LINE // WHATSAPP
              </p>
              <h2 className="mt-2 font-display text-xl font-semibold text-[#F2F0EA]">Direct Contact</h2>
              <dl className="mt-6 space-y-5 text-sm border-t border-white/15 pt-5">
                {siteConfig.contact.whatsapp && (
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[#5E5D58]">WHATSAPP</dt>
                    <dd className="mt-1">
                      <a
                        href={`https://wa.me/${siteConfig.contact.whatsappDigits}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-[#4B5BFF] hover:underline"
                      >
                        {siteConfig.contact.whatsapp}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </dd>
                  </div>
                )}
                {siteConfig.contact.email && (
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[#5E5D58]">EMAIL</dt>
                    <dd className="mt-1 text-[#F2F0EA]">
                      <a href={`mailto:${siteConfig.contact.email}`} className="hover:underline">
                        {siteConfig.contact.email}
                      </a>
                    </dd>
                  </div>
                )}
                {siteConfig.contact.phone && (
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[#5E5D58]">PHONE</dt>
                    <dd className="mt-1 text-[#F2F0EA]">{siteConfig.contact.phone}</dd>
                  </div>
                )}
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[#5E5D58]">LOCATION</dt>
                  <dd className="mt-1 text-[#F2F0EA]">
                    {siteConfig.contact.address
                      ? `${siteConfig.contact.address}, ${siteConfig.contact.location}`
                      : siteConfig.contact.location}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
