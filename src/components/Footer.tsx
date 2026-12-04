interface FooterProps {
  onNavigateHome: (sectionId?: string) => void;
}

/**
 * Dark blue (#0B1F4B) footer displaying MSM Store branding, address, quick links, and copyright.
 */
export function Footer({ onNavigateHome }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1F4B] text-white border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-xl font-extrabold tracking-tight text-white">
              MSM Store
            </p>
            <p className="mt-1 text-sm text-blue-200">
              Kongu Thirupathi Temple Opposite, SPB Colony, Pallipalayam, Erode, Tamilnadu - 638007
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-6 text-sm text-blue-100">
            {[
              { label: 'Home', id: 'home' },
              { label: 'Categories', id: 'categories' },
              { label: 'About', id: 'about' },
              { label: 'Contact', id: 'contact' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome(item.id);
                }}
                className="hover:text-[#F5B301] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 border-t border-white/15 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-blue-200/80">
          <p>© {currentYear} MSM Store. All rights reserved.</p>
          <p>Open daily 8:30 AM to 9:30 PM · +91 98421 91061</p>
        </div>
      </div>
    </footer>
  );
}
