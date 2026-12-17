import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import MemberLoginModal from '@/components/auth/MemberLoginModal';
import { useSettings, useNavigation } from '@/hooks/useSiteContent';
import { DEFAULT_HEADER_NAV } from '@/lib/siteContent';

function hexToRgba(hex, alpha = 1) {
  if (!hex || !hex.startsWith('#') || (hex.length !== 7 && hex.length !== 4)) {
    return `rgba(0,0,0,${alpha})`;
  }
  let value = hex.slice(1);
  if (value.length === 3) value = value.split('').map((c) => c + c).join('');
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

export default function Header() {
  const header = useSettings('header');
  const { data: navItems = [] } = useNavigation('header');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menu = navItems.length
    ? navItems
    : DEFAULT_HEADER_NAV.map((item, index) => ({ ...item, id: `default-${index}`, visible: true }));
  const parents = menu.filter((item) => !item.parent_id);
  const childrenOf = (id) => menu.filter((item) => item.parent_id === id);
  const solid = isScrolled || !header.transparent_at_top;
  const bg = solid ? hexToRgba(header.bg_color, (header.bg_opacity ?? 95) / 100) : 'transparent';

  const linkStyle = { color: header.link_color };

  return (
    <>
      <header
        className={`${header.sticky ? 'fixed' : 'absolute'} top-0 left-0 right-0 z-50 transition-all duration-300`}
        style={{ backgroundColor: bg, backdropFilter: solid ? 'blur(6px)' : 'none' }}
      >
        {header.announcement_enabled && (
          <a
            href={header.announcement_url || '/StartNow'}
            className="block text-center text-[11px] sm:text-xs font-bold uppercase tracking-wider py-2 px-4"
            style={{ backgroundColor: header.announcement_bg, color: header.announcement_text_color }}
          >
            {header.announcement_text}
          </a>
        )}

        <div className={`container mx-auto px-6 ${solid ? 'py-4' : 'py-6'}`}>
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to={header.logo_link || '/'} className="flex items-center gap-3 group">
              {header.logo_url && (
                <img
                  src={header.logo_url}
                  alt={header.logo_alt || 'Logo'}
                  className="w-auto object-contain"
                  style={{ height: `${header.logo_height || 40}px` }}
                />
              )}
              {header.show_brand_text && (
                <span
                  className="text-xl font-black uppercase tracking-tight klavika-logo"
                  style={{ color: header.brand_color }}
                >
                  {header.brand_text}
                  <span style={{ color: header.brand_accent_color }}>{header.brand_accent}</span>
                </span>
              )}
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8 ml-9 mr-3">
              {parents.map((item) => {
                const children = childrenOf(item.id);
                return (
                  <div key={item.id} className="relative group">
                    <Link
                      to={item.url}
                      target={item.open_new_tab ? '_blank' : undefined}
                      rel={item.open_new_tab ? 'noopener noreferrer' : undefined}
                      className="text-sm font-bold uppercase tracking-wider transition-colors md:text-xs inline-flex items-center gap-1"
                      style={linkStyle}
                      onMouseEnter={(e) => (e.currentTarget.style.color = header.link_hover_color)}
                      onMouseLeave={(e) => (e.currentTarget.style.color = header.link_color)}
                    >
                      {item.label}
                      {children.length > 0 && <ChevronDown className="w-3 h-3" />}
                    </Link>
                    {children.length > 0 && (
                      <div className="absolute left-0 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                        <div className="bg-black border border-zinc-800 py-2 min-w-[190px]">
                          {children.map((child) => (
                            <Link
                              key={child.id}
                              to={child.url}
                              target={child.open_new_tab ? '_blank' : undefined}
                              rel={child.open_new_tab ? 'noopener noreferrer' : undefined}
                              className="block px-4 py-2 text-xs font-bold uppercase tracking-wider text-zinc-300 hover:text-white hover:bg-zinc-900"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              {header.cta_text && (
                <Link
                  to={header.cta_url || '/StartNow'}
                  className="inline-flex items-center justify-center gap-2 font-bold uppercase tracking-wider transition-all duration-300 px-5 py-2.5 text-xs text-white"
                  style={{ backgroundColor: 'var(--brand-primary, #2563eb)' }}
                >
                  {header.cta_text}
                </Link>
              )}
              {header.show_member_login && (
                <button
                  onClick={() => setLoginModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 font-bold uppercase tracking-wider transition-all duration-300 px-5 py-2.5 text-xs border-2 border-white text-white hover:bg-white hover:text-black"
                >
                  {header.member_login_text}
                </button>
              )}
            </div>

            <div>
              <button
                onClick={() => (window.location.href = header.cta_url || '/StartNow')}
                className="lg:hidden text-white px-4 bg-blue-600 font-bold uppercase mr-2 text-center min-w-[32] sm:-translate-y-[6px]"
              >
                <span className="block sm:hidden leading-tight">
                  Start<br />Now
                </span>
                <span className="hidden sm:block">Start Now →</span>
              </button>

              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden text-white p-2">
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-black pt-24 lg:hidden overflow-y-auto"
          >
            <nav className="container mx-auto px-6 pb-10">
              <div className="flex flex-col gap-6">
                {parents.map((item) => (
                  <div key={item.id}>
                    <Link
                      to={item.url}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-2xl font-bold uppercase tracking-wider text-white hover:text-blue-500 transition-colors"
                    >
                      {item.label}
                    </Link>
                    {childrenOf(item.id).map((child) => (
                      <Link
                        key={child.id}
                        to={child.url}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block mt-3 pl-4 text-lg font-bold uppercase tracking-wider text-zinc-400 hover:text-white"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ))}
                <div className="pt-6 border-t border-zinc-800 space-y-4">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      window.location.href = header.cta_url || '/StartNow';
                    }}
                    className="block w-full text-center px-10 py-5 bg-blue-600 text-white font-bold uppercase tracking-wider"
                  >
                    {header.cta_text || 'Start Now'}
                  </button>
                  {header.show_member_login && (
                    <button
                      onClick={() => {
                        setLoginModalOpen(true);
                        setMobileMenuOpen(false);
                      }}
                      className="block w-full text-center px-10 py-5 text-base border-2 border-white text-white hover:bg-white hover:text-black font-bold uppercase tracking-wider transition-all duration-300"
                    >
                      {header.member_login_text}
                    </button>
                  )}
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <MemberLoginModal isOpen={loginModalOpen} onClose={() => setLoginModalOpen(false)} />
    </>
  );
}