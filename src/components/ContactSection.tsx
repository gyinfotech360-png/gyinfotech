import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';

/**
 * Contact section displaying MSM Store address, tap-to-call phone, store hours,
 * direct WhatsApp link, embedded Google Map, and directions button.
 */
export function ContactSection() {
  const whatsappUrl = 'https://wa.me/919842191061';
  const directionsUrl =
    'https://www.google.com/maps/place/Murugan+Fancy+Store/@11.3557952,75.3343863,8z/data=!4m10!1m2!2m1!1sMurugan+Fancy+Store!3m6!1s0x3ba965ded1dd23ef:0xf8fcbcb5a9da0847!8m2!3d11.3557952!4d77.7733511!15sChNNdXJ1Z2FuIEZhbmN5IFN0b3JlkgEPc2hvcHBpbmdfY2VudGVy4AEA!16s%2Fg%2F11g71h0xh2?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D';

  return (
    <section id="contact" className="border-t border-slate-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#1E40AF]">Visit or Reach Out</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0B1F4B] sm:text-3xl text-balance">
            Contact MSM Store
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Check product availability, ask about sizes or brands, or visit our store in Pallipalayam, Erode.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Store Details Card */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-7">
            <div className="space-y-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1F4B] text-[#F5B301]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-[#0B1F4B]">
                    Store Address
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    MSM Store, Kongu Thirupathi Temple Opposite,
                    <br />
                    SPB Colony, Pallipalayam, Erode,
                    <br />
                    Tamilnadu - 638007
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1F4B] text-[#F5B301]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-[#0B1F4B]">
                    Phone Number
                  </h3>
                  <a
                    href="tel:+919842191061"
                    className="mt-1 inline-block text-sm font-medium text-[#1E40AF] hover:underline tabular-nums"
                  >
                    +91 98421 91061
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1F4B] text-[#F5B301]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-[#0B1F4B]">
                    Store Timing
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    8:30 AM to 9:30 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-200 pt-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#15803D] px-5 py-3.5 font-display text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] min-h-[48px]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Inquire on WhatsApp
              </a>
            </div>
          </div>

          {/* Embedded Google Map + Directions Button */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-xs">
              <iframe
                title="MSM Store Location Map - Pallipalayam, Erode"
                src="https://maps.google.com/maps?q=11.3557952,77.7733511&z=15&output=embed"
                className="h-80 sm:h-96 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto sm:self-start items-center justify-center gap-2 rounded-xl bg-[#0B1F4B] px-5 py-3 font-display text-sm font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F4B] min-h-[44px]"
            >
              <MapPin className="h-4 w-4 text-[#F5B301]" aria-hidden="true" />
              Get Directions / Open in Google Maps
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
