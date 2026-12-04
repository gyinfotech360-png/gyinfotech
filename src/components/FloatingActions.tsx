import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';

/**
 * Floating bottom-right action controls:
 * - Scroll to top button (visible after scrolling down)
 * - Floating WhatsApp button for direct store inquiries
 */
export function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 320);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0B1F4B] shadow-md transition-all duration-150 hover:bg-[#0B1F4B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </button>
      )}

      <a
        href="https://wa.me/919842191061"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with MSM Store on WhatsApp"
        className="inline-flex h-12 items-center gap-2 rounded-full bg-[#15803D] px-4 text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
      </a>
    </div>
  );
}
