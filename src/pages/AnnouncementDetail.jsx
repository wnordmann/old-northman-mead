import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { announcements, partitionAnnouncements } from '../data/announcements';

const FadeInUp = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ duration: 0.55, delay, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
);

const AnnouncementDetail = () => {
  const { id } = useParams();
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const event = announcements.find((item) => item.id === id);
  const { past } = partitionAnnouncements();
  const isPast = event ? past.some((item) => item.id === event.id) : false;

  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen]);

  if (!event) {
    return (
      <div className="min-h-screen bg-[#1c1a17] text-[#e6dfcc] flex flex-col items-center justify-center px-6 py-24 text-center">
        <p className="font-['Oswald'] text-sm tracking-[0.25em] uppercase text-[#c69f69] mb-3">
          ANNOUNCEMENTS
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">Announcement Not Found</h1>
        <p className="font-['Inter'] text-base text-[#e6dfcc]/80 max-w-md mb-8">
          That gathering or announcement may have moved or been archived.
        </p>
        <Link
          to="/announcements"
          className="min-h-[48px] inline-flex items-center px-6 py-3 rounded-xl bg-[#c69f69] text-[#1c1a17] font-['Oswald'] font-bold tracking-widest uppercase hover:bg-[#e6dfcc] transition-colors"
        >
          &larr; Back to Announcements Overview
        </Link>
      </div>
    );
  }

  const flyerSrc = event.flyerImg ? `${import.meta.env.BASE_URL}${event.flyerImg}` : null;

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#1c1a17]">
      {/* Top Breadcrumb Bar */}
      <div className="sticky top-0 z-30 w-full bg-[#161412]/95 backdrop-blur-md border-b border-[#c69f69]/30 pl-32 sm:pl-36 lg:pl-10 pr-5 sm:pr-10 py-3.5 flex flex-wrap items-center justify-between gap-3 font-['Oswald']">
        <Link
          to="/announcements"
          className="min-h-[40px] inline-flex items-center gap-2 text-xs sm:text-sm text-[#c69f69] hover:text-white uppercase tracking-widest font-semibold transition-colors"
        >
          <span>&larr;</span>
          <span>All Announcements</span>
        </Link>
        <div className="flex items-center gap-4 text-xs uppercase tracking-widest">
          <Link to="/announcements/upcoming" className="text-[#e6dfcc]/80 hover:text-[#c69f69] transition-colors">
            Upcoming
          </Link>
          <Link to="/announcements/past" className="text-[#e6dfcc]/80 hover:text-[#c69f69] transition-colors">
            Past Events
          </Link>
        </div>
      </div>

      {/* Main Announcement & Full Flyer Showcase */}
      <section className="w-full py-10 sm:py-16 px-5 sm:px-10 md:px-16 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <FadeInUp>
            <article className="bg-[#161412] border-2 border-[#c69f69]/40 rounded-2xl overflow-hidden shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-start">
                {/* Flyer Centerpiece */}
                {flyerSrc && (
                  <div className="lg:col-span-7 p-4 sm:p-6 md:p-8 flex flex-col items-center justify-center bg-[#12100e]">
                    <button
                      type="button"
                      onClick={() => setIsLightboxOpen(true)}
                      className="group relative block w-full max-w-xl focus:outline-none cursor-zoom-in"
                      aria-label={`View ${event.title} flyer full size`}
                    >
                      <img
                        src={flyerSrc}
                        alt={event.flyerAlt}
                        className="w-full h-auto rounded-xl border border-[#c69f69]/40 shadow-[0_20px_50px_rgba(0,0,0,0.85)] transition-transform duration-300 group-hover:scale-[1.01]"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsLightboxOpen(true)}
                      className="mt-3 min-h-[44px] px-4 py-2 text-xs font-['Oswald'] tracking-widest uppercase text-[#c69f69] hover:text-[#e6dfcc] transition-colors cursor-pointer"
                    >
                      Tap Flyer to Enlarge ⤢
                    </button>
                  </div>
                )}

                {/* Event Details Panel */}
                <div className={`${flyerSrc ? 'lg:col-span-5' : 'lg:col-span-12'} p-6 sm:p-8 md:p-10 flex flex-col justify-between space-y-6`}>
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-block px-3.5 py-1 rounded-md font-['Oswald'] text-xs tracking-[0.2em] uppercase font-bold border ${
                          isPast
                            ? 'bg-[#e6dfcc]/10 border-[#e6dfcc]/40 text-[#e6dfcc]'
                            : 'bg-[#c69f69]/15 border-[#c69f69]/60 text-[#c69f69]'
                        }`}
                      >
                        {isPast ? 'Past Event' : event.badge || 'Upcoming'}
                      </span>
                    </div>

                    <div>
                      <h1 className="text-3xl sm:text-5xl font-bold text-[#e6dfcc] leading-tight">
                        {event.title}
                      </h1>
                      <p className="mt-2 font-['Oswald'] text-lg sm:text-xl text-[#c69f69] tracking-wider uppercase">
                        {event.displayDate}
                      </p>
                    </div>

                    <p className="font-['Inter'] text-base text-[#e6dfcc]/85 leading-relaxed">
                      {isPast && event.recap ? event.recap : event.summary}
                    </p>

                    {event.schedule?.length > 0 && (
                      <div className="grid grid-cols-2 gap-3 pt-2">
                        {event.schedule.map((slot) => (
                          <div
                            key={slot.label}
                            className="bg-[#1c1a17] border border-[#c69f69]/30 rounded-xl p-3.5"
                          >
                            <p className="font-['Oswald'] text-xs text-[#c69f69] tracking-widest uppercase">
                              {slot.label}
                            </p>
                            <p className="font-['Oswald'] text-xl text-[#e6dfcc] font-bold mt-1">
                              {slot.time}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {event.location && (
                      <div className="bg-[#1c1a17] border border-[#c69f69]/30 rounded-xl p-4">
                        <p className="font-['Oswald'] text-xs text-[#c69f69] tracking-widest uppercase mb-1">
                          Location
                        </p>
                        <p className="font-['Inter'] text-base text-[#e6dfcc] font-medium">
                          {event.location}
                        </p>
                        {event.mapUrl && (
                          <a
                            href={event.mapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg bg-[#c69f69] text-[#1c1a17] font-['Oswald'] text-sm font-bold tracking-widest uppercase hover:bg-[#e6dfcc] transition-colors"
                          >
                            Open in Maps &rarr;
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  {event.featuredExpressions?.length > 0 && (
                    <div className="pt-5 border-t border-[#c69f69]/20">
                      <p className="font-['Oswald'] text-xs text-[#c69f69] tracking-widest uppercase mb-3">
                        Featured Expressions
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {event.featuredExpressions.map((expr) => (
                          <Link
                            key={expr.to}
                            to={expr.to}
                            className="min-h-[44px] inline-flex items-center px-3.5 py-2 rounded-lg bg-[#1c1a17] border border-[#c69f69]/35 text-[#e6dfcc] font-['Oswald'] text-xs tracking-wider uppercase hover:border-[#c69f69] hover:text-[#c69f69] transition-colors"
                          >
                            {expr.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </article>
          </FadeInUp>
        </div>
      </section>

      {/* Full-Size Flyer Lightbox Modal */}
      {isLightboxOpen && flyerSrc && (
        <div
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
          role="dialog"
          aria-modal="true"
          aria-label={`${event.title} flyer`}
        >
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            className="fixed top-4 right-4 z-50 w-12 h-12 rounded-full bg-[#161412] border-2 border-[#c69f69] text-[#c69f69] hover:bg-[#c69f69] hover:text-[#161412] flex items-center justify-center text-xl font-bold transition-colors cursor-pointer"
            aria-label="Close flyer preview"
          >
            ✕
          </button>
          <img
            src={flyerSrc}
            alt={event.flyerAlt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-full w-auto object-contain rounded-xl border border-[#c69f69]/50 shadow-2xl cursor-default"
          />
        </div>
      )}
    </div>
  );
};

export default AnnouncementDetail;
