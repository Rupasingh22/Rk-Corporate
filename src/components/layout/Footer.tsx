import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../config/siteConfig';
import { CorporateLogo } from '../ui/CorporateLogo';
import { SocialIcon } from '../ui/SocialIcon';
import type { LegalDocType } from './LegalModal';
import { LegalModal } from './LegalModal';

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  const handleNewsletterSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = newsletterEmail.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed) {
      setNewsletterError('Please enter an institutional email address.');
      return;
    }
    if (!emailPattern.test(trimmed)) {
      setNewsletterError('Please provide a valid email address format.');
      return;
    }

    setNewsletterError('');
    setIsSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="relative overflow-hidden bg-midnight-950 text-silver-300">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-royal-400/60 to-transparent" />

      <div className="container-editorial py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Column 1: Institutional Overview */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <CorporateLogo variant="light" showTagline />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-silver-400">
              {siteConfig.legalName} is an independent corporate strategy, infrastructure capital,
              and enterprise transformation advisory firm serving boards across four continents.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {siteConfig.socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} (${social.handle})`}
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] text-silver-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-royal-400 hover:bg-royal-600 hover:text-white"
                >
                  <SocialIcon id={social.id} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="sm:col-span-6 lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Firm Directory
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Services', to: '/services' },
                { label: 'Our Team', to: '/team' },
                { label: 'Contact Us', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-silver-400 transition-colors hover:text-ice-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Advisory Practices */}
          <div className="sm:col-span-6 lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Advisory Practices
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { label: 'Corporate Strategy & M&A', to: '/services#practice-strategy-ma' },
                { label: 'Infrastructure Capital Advisory', to: '/services#practice-infrastructure-capital' },
                { label: 'Enterprise AI Transformation', to: '/services#practice-enterprise-transformation' },
                { label: 'Sovereign Risk & Governance', to: '/services#practice-risk-governance' },
                { label: 'Quantitative Frameworks', to: '/services#frameworks' },
              ].map((service) => (
                <li key={service.label}>
                  <Link
                    to={service.to}
                    className="text-silver-400 transition-colors hover:text-ice-200"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Global Contact & Quarterly Briefings */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Zurich Headquarters
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-silver-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-royal-300" aria-hidden="true" />
                <span>Bahnhofstrasse 42, Suite 600, 8001 Zurich, Switzerland</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-royal-300" aria-hidden="true" />
                <a
                  href={`tel:${siteConfig.primaryPhone.replace(/[^\d+]/g, '')}`}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.primaryPhone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-royal-300" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.primaryEmail}`}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.primaryEmail}
                </a>
              </li>
            </ul>

            <div className="mt-7 rounded-md border border-white/10 bg-white/[0.03] p-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-white">
                Board Memorandum Dispatch
              </p>
              <p className="mt-1 text-xs text-silver-400">
                Quarterly institutional strategy notes. Strictly curated.
              </p>

              {isSubscribed ? (
                <div className="mt-3 flex items-center gap-2 rounded-md bg-royal-600/25 px-3 py-2.5 text-xs font-medium text-ice-200">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Subscribed to RKCorporate briefings.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} noValidate className="mt-3">
                  <div className="flex gap-2">
                    <label htmlFor="footer-newsletter-email" className="sr-only">
                      Institutional email address
                    </label>
                    <input
                      id="footer-newsletter-email"
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => {
                        setNewsletterEmail(e.target.value);
                        if (newsletterError) setNewsletterError('');
                      }}
                      placeholder="executive@institution.com"
                      className="w-full min-w-0 rounded-md border border-white/15 bg-midnight-900 px-3 py-2 text-xs text-white placeholder:text-silver-500 focus:border-royal-400 focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe to RKCorporate dispatch"
                      className="inline-flex shrink-0 items-center justify-center rounded-md bg-royal-gradient px-3.5 py-2 text-xs font-semibold text-white transition-all hover:shadow-royal-glow"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                  {newsletterError ? (
                    <p className="mt-1.5 text-[11px] text-rose-400">{newsletterError}</p>
                  ) : null}
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-silver-400 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.legalName} Fictional Portfolio Demonstration.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalDoc('privacy')}
              className="transition-colors hover:text-white"
            >
              Privacy Charter
            </button>
            <button
              type="button"
              onClick={() => setLegalDoc('terms')}
              className="transition-colors hover:text-white"
            >
              Terms of Engagement
            </button>
            <span className="font-mono text-[11px] text-silver-500">
              {siteConfig.headquartersLabel}
            </span>
          </div>
        </div>
      </div>

      <LegalModal activeDoc={legalDoc} onClose={() => setLegalDoc(null)} />
    </footer>
  );
}
