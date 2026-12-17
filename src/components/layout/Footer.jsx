import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { useSettings, useNavigation } from '@/hooks/useSiteContent';
import { DEFAULT_FOOTER_NAV } from '@/lib/siteContent';

export default function Footer() {
  const footer = useSettings('footer');
  const { data: savedLinks = [] } = useNavigation('footer');
  const links = savedLinks.length
    ? savedLinks
    : DEFAULT_FOOTER_NAV.map((item, index) => ({ ...item, id: `default-${index}` }));

  const copyright = (footer.copyright || '© {year} LiftLab').replace('{year}', new Date().getFullYear());

  return (
    <footer style={{ backgroundColor: footer.bg_color, color: footer.text_color }}>
      {/* Virtual Tour */}
      {footer.show_tour && footer.tour_embed && (
        <div className="border-t border-zinc-800">
          <div className="container mx-auto px-4 sm:px-6 py-12 md:py-16">
            <div className="text-center mb-8">
              <p className="text-sm font-bold uppercase tracking-[0.2em] mb-2" style={{ color: footer.accent_color }}>
                {footer.tour_subtitle}
              </p>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold uppercase">{footer.tour_title}</h3>
            </div>
            <div className="max-w-4xl mx-auto aspect-video bg-zinc-900 overflow-hidden">
              <iframe src={footer.tour_embed} title="Virtual Tour" className="w-full h-full" frameBorder="0" allowFullScreen />
            </div>
          </div>
        </div>
      )}

      {/* Call to action */}
      {footer.show_cta && (
        <div className="border-t border-zinc-800">
          <div className="container mx-auto px-4 sm:px-6 py-12 md:py-16">
            <div className="max-w-2xl mx-auto text-center">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight mb-3 sm:mb-4">
                {footer.cta_title}
              </h3>
              <p className="text-sm sm:text-base mb-6 sm:mb-8" style={{ color: footer.muted_color }}>
                {footer.cta_description}
              </p>
              <Link
                to={footer.cta_button_url || '/StartNow'}
                className="inline-flex items-center justify-center px-8 py-4 text-white font-bold uppercase tracking-wider"
                style={{ backgroundColor: 'var(--brand-primary, #2563eb)' }}
              >
                {footer.cta_button_text}
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Footer columns */}
      <div className="border-t border-zinc-800">
        <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {/* Brand */}
            <div>
              <Link to="/" className="flex items-center gap-3 mb-6">
                {footer.logo_url && (
                  <img src={footer.logo_url} alt={footer.logo_alt || 'Logo'} className="h-6 sm:h-8 w-auto object-contain" />
                )}
                <span className="text-base sm:text-lg font-black uppercase tracking-tight klavika-logo">
                  {footer.brand_text}
                  <span style={{ color: footer.accent_color }}>{footer.brand_accent}</span>
                </span>
              </Link>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: footer.muted_color }}>
                {footer.description}
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="font-bold uppercase tracking-wider text-xs sm:text-sm mb-3 sm:mb-4">{footer.nav_title}</h4>
              <ul className="space-y-2 sm:space-y-3">
                {links.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={item.url}
                      className="text-xs sm:text-sm transition-colors hover:text-white"
                      style={{ color: footer.muted_color }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold uppercase tracking-wider text-xs sm:text-sm mb-3 sm:mb-4">{footer.contact_title}</h4>
              <ul className="space-y-2 sm:space-y-3">
                {footer.email && (
                  <li>
                    <a
                      href={`mailto:${footer.email}`}
                      className="flex items-center gap-2 text-xs sm:text-sm transition-colors hover:text-white"
                      style={{ color: footer.muted_color }}
                    >
                      <Mail className="w-3 h-3 sm:w-4 sm:h-4" />
                      {footer.email}
                    </a>
                  </li>
                )}
                {footer.phone && (
                  <li>
                    <a
                      href={`tel:${footer.phone_link || footer.phone}`}
                      className="flex items-center gap-2 text-xs sm:text-sm transition-colors hover:text-white"
                      style={{ color: footer.muted_color }}
                    >
                      <Phone className="w-3 h-3 sm:w-4 sm:h-4" />
                      {footer.phone}
                    </a>
                  </li>
                )}
                {footer.address && (
                  <li>
                    <div className="flex items-start gap-2 text-xs sm:text-sm" style={{ color: footer.muted_color }}>
                      <MapPin className="w-3 h-3 sm:w-4 sm:h-4 mt-0.5 flex-shrink-0" />
                      <span>{footer.address}</span>
                    </div>
                  </li>
                )}
                {footer.hours && (
                  <li className="text-xs sm:text-sm" style={{ color: footer.muted_color }}>
                    {footer.hours}
                  </li>
                )}
              </ul>
            </div>

            {/* Social */}
            <div className="col-span-2 md:col-span-1">
              <h4 className="font-bold uppercase tracking-wider text-xs sm:text-sm mb-3 sm:mb-4">{footer.social_title}</h4>
              <div className="flex gap-3 sm:gap-4">
                {footer.facebook && (
                  <a
                    href={footer.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 sm:w-10 sm:h-10 bg-zinc-900 hover:bg-blue-600 flex items-center justify-center transition-colors"
                  >
                    <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
                  </a>
                )}
                {footer.instagram && (
                  <a
                    href={footer.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 sm:w-10 sm:h-10 bg-zinc-900 hover:bg-blue-600 flex items-center justify-center transition-colors"
                  >
                    <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
                  </a>
                )}
                {footer.youtube && (
                  <a
                    href={footer.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 sm:w-10 sm:h-10 bg-zinc-900 hover:bg-red-600 flex items-center justify-center transition-colors"
                  >
                    <Youtube className="w-4 h-4 sm:w-5 sm:h-5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-zinc-800">
        <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <div
            className="flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4 text-[10px] sm:text-xs"
            style={{ color: footer.muted_color }}
          >
            <p>{copyright}</p>
            <div className="flex gap-4 sm:gap-6">
              <a href={footer.privacy_url || '#'} className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href={footer.terms_url || '#'} className="hover:text-white transition-colors">
                Terms of Service
              </a>
              {footer.show_admin_link && (
                <Link to="/AdminDashboard" className="hover:text-white transition-colors">
                  Admin Dashboard
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}