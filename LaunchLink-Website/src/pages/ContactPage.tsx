import React, { useState } from 'react';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { SeoHead } from '../components/seo/SeoHead';
import { siteConfig } from '../config/siteConfig';
import { EnquiryPath } from '../types';
import { submitEnquiry } from '../services/enquiryService';

export default function ContactPage() {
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
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;

    setError('');
    setSuccess('');

    if (!name.trim() || !businessEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail.trim())) {
      setError('Please enter your name and a valid business email.');
      return;
    }
    if (!description.trim()) {
      setError('Please share a brief description so we can prepare for the conversation.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitEnquiry({
        enquiryPath,
        name,
        businessEmail,
        description,
        businessName,
        businessType,
        assistanceType,
        honeypot,
      });
      if (result.ok) {
        setSuccess(result.message);
      } else {
        setError(result.message);
      }
    } catch {
      setError(
        'Something went wrong while sending your message. Please try again later.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <SeoHead
        title="Contact LaunchLink | Start a Conversation"
        description="Have an operational challenge or product idea? Start a conversation with LaunchLink—no finished spec required."
        path="/contact"
      />
      <Section theme="dark">
        <p className="font-mono text-xs uppercase tracking-wider text-brand-cyan">CONTACT</p>
        <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Start a Conversation.</h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-300">
          You don&apos;t need a finished technical specification to reach out. Tell us about your business challenge, software need, or product idea.
        </p>
      </Section>

      <Section theme="light">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {success ? (
              <Card theme="light" className="border-emerald-300 bg-emerald-50">
                <h2 className="font-display text-2xl font-semibold text-emerald-900">Enquiry Received</h2>
                <p className="mt-3 text-emerald-800">{success}</p>
              </Card>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">
                    What would you like to discuss?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {[
                      ['business-problem', 'Discuss a Business Problem'],
                      ['software-development', 'Request Software Development'],
                      ['startup-product', 'Explore a Startup / Product Idea'],
                      ['general', 'General Enquiry'],
                    ].map(([val, label]) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setEnquiryPath(val as EnquiryPath)}
                        className={`rounded-lg border px-3 py-2.5 text-left text-sm font-medium min-h-[44px] ${enquiryPath === val
                            ? 'border-brand-primary bg-brand-primary/10 text-brand-primary'
                            : 'border-slate-300 text-slate-700 hover:bg-slate-50'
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

                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-900">
                    Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm min-h-[48px] focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-900">
                    Business Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={businessEmail}
                    onChange={(e) => setBusinessEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm min-h-[48px] focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                  />
                </div>

                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-slate-900">
                    Short Description of Your Enquiry *
                  </label>
                  <textarea
                    id="description"
                    rows={4}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Briefly describe what you're looking to solve or build..."
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="businessName" className="block text-sm font-medium text-slate-900">
                      Business Name (Optional)
                    </label>
                    <input
                      id="businessName"
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Your company or startup"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm min-h-[48px]"
                    />
                  </div>
                  <div>
                    <label htmlFor="businessType" className="block text-sm font-medium text-slate-900">
                      Business Type (Optional)
                    </label>
                    <select
                      id="businessType"
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm min-h-[48px]"
                    >
                      <option value="">Select...</option>
                      <option value="Manufacturing">Manufacturing</option>
                      <option value="Distribution / Wholesale">Distribution / Wholesale</option>
                      <option value="Retail">Retail</option>
                      <option value="SME / Services">SME / Services</option>
                      <option value="Startup">Startup</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="assistanceType" className="block text-sm font-medium text-slate-900">
                    Type of Assistance (Optional)
                  </label>
                  <select
                    id="assistanceType"
                    value={assistanceType}
                    onChange={(e) => setAssistanceType(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm min-h-[48px]"
                  >
                    <option value="">Select...</option>
                    <option value="Business Process Analysis">Business Process Analysis</option>
                    <option value="Custom Software">Custom Software</option>
                    <option value="SaaS / MVP Development">SaaS / MVP Development</option>
                    <option value="System Integration">System Integration</option>
                    <option value="Product Enquiry">Product Enquiry</option>
                    <option value="General">General</option>
                  </select>
                </div>

                {error && (
                  <p role="alert" className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
                    {error}
                  </p>
                )}

                <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
                  {submitting ? 'Sending your enquiry...' : 'Send Enquiry'}
                </Button>

                <p className="text-xs text-slate-500">
                  Your details are used solely to respond to your enquiry. Submitting this form does not create any obligation or project agreement.
                </p>
              </form>
            )}
          </div>

          <div className="lg:col-span-5">
            <Card theme="light">
              <h2 className="font-display text-xl font-semibold">Direct Contact</h2>
              <dl className="mt-4 space-y-4 text-sm">
                {siteConfig.contact.email && (
                  <div>
                    <dt className="font-mono text-xs text-slate-500">EMAIL</dt>
                    <dd className="mt-1 text-slate-800">
                      <a href={`mailto:${siteConfig.contact.email}`} className="hover:underline">
                        {siteConfig.contact.email}
                      </a>
                    </dd>
                  </div>
                )}
                {siteConfig.contact.whatsapp && (
                  <div>
                    <dt className="font-mono text-xs text-slate-500">WHATSAPP</dt>
                    <dd className="mt-1 text-slate-800">{siteConfig.contact.whatsapp}</dd>
                  </div>
                )}
                {siteConfig.contact.phone && (
                  <div>
                    <dt className="font-mono text-xs text-slate-500">PHONE</dt>
                    <dd className="mt-1 text-slate-800">{siteConfig.contact.phone}</dd>
                  </div>
                )}
                <div>
                  <dt className="font-mono text-xs text-slate-500">LOCATION</dt>
                  <dd className="mt-1 text-slate-800">
                    {siteConfig.contact.address
                      ? `${siteConfig.contact.address}, ${siteConfig.contact.location}`
                      : siteConfig.contact.location}
                  </dd>
                </div>
              </dl>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}

