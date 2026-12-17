import React, { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import {
  Shield, LayoutDashboard, FileText, Menu, PanelBottom, Dumbbell, Users, Quote,
  Inbox, Megaphone, Image as ImageIcon, Palette, Search, Settings, CalendarCheck,
  LogOut, ExternalLink, Loader2, LayoutGrid
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import OverviewPanel from '@/components/admin/OverviewPanel';
import PageManager from '@/components/admin/PageManager';
import HeaderNavManager from '@/components/admin/HeaderNavManager';
import FooterManager from '@/components/admin/FooterManager';
import ServiceManager from '@/components/admin/ServiceManager';
import PlanTablesManager from '@/components/admin/PlanTablesManager';
import TeamManager from '@/components/admin/TeamManager';
import TestimonialManager from '@/components/admin/TestimonialManager';
import FormsManager from '@/components/admin/FormsManager';
import PopupManager from '@/components/admin/PopupManager';
import MediaLibrary from '@/components/admin/MediaLibrary';
import DesignManager from '@/components/admin/DesignManager';
import SeoManager from '@/components/admin/SeoManager';
import SiteSettingsManager from '@/components/admin/SiteSettingsManager';
import { BookingsPanel, LeadsPanel } from '@/components/admin/BusinessPanels';
import { ensureSiteContent } from '@/lib/seedSite';

const ADMIN_ALLOWLIST = [
  'kyberstrategygroup@gmail.com',
  'dylanspence8@gmail.com',
  'mattyberes@gmail.com',
  'contact@liftlab.ca'
];

const isAdminUser = (currentUser) =>
  currentUser?.role === 'admin' || ADMIN_ALLOWLIST.includes(currentUser?.email);

const SECTIONS = [
  { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
  { id: 'pages', label: 'Page Management', icon: FileText },
  { id: 'header', label: 'Header & Navigation', icon: Menu },
  { id: 'footer', label: 'Footer Management', icon: PanelBottom },
  { id: 'services', label: 'Services & Programs', icon: Dumbbell },
  { id: 'plans', label: 'Pricing Tables', icon: LayoutGrid },
  { id: 'team', label: 'Team Management', icon: Users },
  { id: 'testimonials', label: 'Members & Testimonials', icon: Quote },
  { id: 'forms', label: 'Forms & Leads', icon: Inbox },
  { id: 'popups', label: 'Pop-ups & Announcements', icon: Megaphone },
  { id: 'media', label: 'Media Library', icon: ImageIcon },
  { id: 'design', label: 'Design & Branding', icon: Palette },
  { id: 'seo', label: 'SEO Management', icon: Search },
  { id: 'settings', label: 'Website Settings', icon: Settings },
  { id: 'bookings', label: 'Bookings', icon: CalendarCheck, group: 'Business' },
  { id: 'leads', label: 'Leads', icon: Inbox, group: 'Business' }
];

let seededThisSession = false;

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [section, setSection] = useState('overview');

  useEffect(() => {
    (async () => {
      try {
        const isAuthenticated = await base44.auth.isAuthenticated();
        if (!isAuthenticated) {
          base44.auth.redirectToLogin('/AdminDashboard');
          return;
        }
        const currentUser = await base44.auth.me();
        setUser(currentUser);
        setIsAuthorized(isAdminUser(currentUser));
      } catch {
        setIsAuthorized(false);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  useEffect(() => {
    if (!isAuthorized || seededThisSession) return;
    seededThisSession = true;
    ensureSiteContent().catch(() => {});
  }, [isAuthorized]);

  const handleLogout = () => base44.auth.logout('/');

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <Loader2 className="w-6 h-6 text-white animate-spin" />
      </div>
    );
  }

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-zinc-900 border border-zinc-800 p-8 text-center">
          <Shield className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-black text-white uppercase mb-2">Unauthorized Access</h1>
          <p className="text-zinc-400 mb-6">You do not have permission to access the Admin Dashboard.</p>
          <Button onClick={() => (window.location.href = '/')} variant="outline">
            Return to Home
          </Button>
        </div>
      </div>
    );
  }

  const renderSection = () => {
    switch (section) {
      case 'pages':
        return <PageManager />;
      case 'header':
        return <HeaderNavManager />;
      case 'footer':
        return <FooterManager />;
      case 'services':
        return <ServiceManager />;
      case 'plans':
        return <PlanTablesManager />;
      case 'team':
        return <TeamManager />;
      case 'testimonials':
        return <TestimonialManager />;
      case 'forms':
        return <FormsManager onNavigate={setSection} />;
      case 'popups':
        return <PopupManager />;
      case 'media':
        return <MediaLibrary />;
      case 'design':
        return <DesignManager />;
      case 'seo':
        return <SeoManager />;
      case 'settings':
        return <SiteSettingsManager user={user} />;
      case 'bookings':
        return <BookingsPanel />;
      case 'leads':
        return <LeadsPanel />;
      default:
        return <OverviewPanel onNavigate={setSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Top bar */}
      <div className="bg-black border-b border-zinc-800 sticky top-0 z-40">
        <div className="px-4 lg:px-6 py-3 flex items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-3 group" title="Go to the website homepage">
            <img
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694b80b3d28da37df32ecb33/c7e7092e7_LL-40-dark-bckgrnd.png"
              alt="LiftLab Logo"
              className="h-8 w-auto object-contain group-hover:opacity-80"
            />
            <span className="text-sm font-black text-white uppercase tracking-tight hidden sm:block">
              Admin Dashboard
            </span>
          </a>
          <div className="flex items-center gap-3">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider px-4 py-2"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              View Website
            </a>
            <span className="text-xs text-zinc-500 hidden md:block">{user?.email}</span>
            <Button onClick={handleLogout} variant="outline" size="sm" className="text-black">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row">
        {/* Sidebar */}
        <aside className="lg:w-64 lg:min-h-screen border-b lg:border-b-0 lg:border-r border-zinc-800 bg-black/40">
          <nav className="flex lg:flex-col gap-1 p-2 overflow-x-auto lg:overflow-visible">
            {SECTIONS.map((item) => (
              <button
                key={item.id}
                onClick={() => setSection(item.id)}
                className={`flex items-center gap-2.5 px-3 py-2.5 text-left text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                  section === item.id
                    ? 'bg-blue-600 text-white'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                }`}
              >
                <item.icon className="w-4 h-4 shrink-0" />
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <main className="flex-1 p-4 lg:p-8 min-w-0">{renderSection()}</main>
      </div>
    </div>
  );
}