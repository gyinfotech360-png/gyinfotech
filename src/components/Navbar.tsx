import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigateHome: (sectionId?: string) => void;
  activeView: 'home' | 'category';
}

/**
 * Sticky dark blue (#0B1F4B) navbar featuring:
 * - "MSM Store" wordmark rendered in bold DARK BLUE (#0B1F4B) inside a crisp white logo plaque
 * - Clean single-line navigation links: Home, Categories, About, Contact
 * - Primary gold CTA button to browse categories
 * - Responsive mobile drawer for small screens
 */
export function Navbar({ onNavigateHome, activeView }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigateHome(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B1F4B] border-b border-white/10 shadow-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Brand Wordmark — "MSM Store" in bold DARK BLUE (#0B1F4B) */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="inline-flex items-center rounded-lg bg-white px-3.5 py-1.5 font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#0B1F4B] whitespace-nowrap shrink-0 transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B301]"
        >
          MSM Store
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-100"
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
              activeView === 'home'
                ? 'border-transparent hover:border-[#F5B301] hover:text-[#F5B301]'
                : 'border-transparent hover:border-[#F5B301] hover:text-[#F5B301]'
            }`}
          >
            Home
          </a>
          <a
            href="#categories"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('categories');
            }}
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#F5B301] hover:text-[#F5B301] transition-colors duration-150"
          >
            Categories
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('about');
            }}
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#F5B301] hover:text-[#F5B301] transition-colors duration-150"
          >
            About
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#F5B301] hover:text-[#F5B301] transition-colors duration-150"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('categories')}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#F5B301] px-4 py-2 text-xs sm:text-sm font-semibold text-[#0B1F4B] whitespace-nowrap shrink-0 shadow-xs transition-colors duration-150 hover:bg-[#e0a400] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-h-[40px]"
          >
            Browse Catalog
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-lg p-2 text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#F5B301] min-h-[44px] min-w-[44px]"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/10 bg-[#0B1F4B] px-4 py-3 space-y-1 animate-fade-in"
        >
          {[
            { label: 'Home', id: 'home' },
            { label: 'Categories', id: 'categories' },
            { label: 'About', id: 'about' },
            { label: 'Contact', id: 'contact' },
          ].map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.id);
              }}
              className="flex items-center rounded-lg px-3 py-2.5 text-base font-medium text-slate-100 hover:bg-white/10 hover:text-[#F5B301] transition-colors min-h-[44px]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
