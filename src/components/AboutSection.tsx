interface AboutSectionProps {
  totalCategories: number;
  totalItems: number;
}

/**
 * About section introducing MSM Store in Pallipalayam, Erode, Tamil Nadu.
 */
export function AboutSection({ totalCategories, totalItems }: AboutSectionProps) {
  return (
    <section id="about" className="border-t border-slate-200 bg-slate-50 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#1E40AF]">About Our Store</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0B1F4B] sm:text-3xl text-balance">
              Your Neighbourhood Household Store in Pallipalayam, Erode
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-600">
              MSM Store is a trusted family-friendly general and household retail store in
              Pallipalayam, Erode, Tamil Nadu. We bring together everyday home essentials under
              one roof—from comfortable footwear by Walkaroo, VKC, and Paragon to durable
              plasticware, heavy-gauge stainless steel vessels, kitchen appliances, gas stove
              spares, bedding, toys, stationery, and traditional pooja items.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              This online catalog lets you comfortably browse our full range of items from
              your phone before visiting our store. Whether you are setting up a new kitchen,
              picking up festive gifts, or replacing daily household items, our team is ready
              to assist you in person from 8:30 AM to 9:30 PM.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="font-display text-2xl font-bold text-[#0B1F4B] tabular-nums">
                  {totalCategories} Departments
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Organized sections covering kitchen, gas stove spares, footwear, bedding, toys, stationery, and home care.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="font-display text-2xl font-bold text-[#0B1F4B] tabular-nums">
                  {totalItems}+ Product Lines
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Stocked regularly with practical sizes, colors, and family-trusted brands.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="font-display text-2xl font-bold text-[#0B1F4B]">
                  In-Store Assistance
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Visit MSM Store directly to inspect quality and compare sizes in person.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
