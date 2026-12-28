import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import NorseSectionDivider from '../components/NorseSectionDivider';
import { partitionAnnouncements } from '../data/announcements';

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

const Announcements = ({ view = 'overview' }) => {
  const { upcoming, past } = partitionAnnouncements();
  const [lightboxItem, setLightboxItem] = useState(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxItem]);

  const showUpcoming = view === 'overview' || view === 'upcoming';
  const showPast = view === 'overview' || view === 'past';

  const headingByView = {
    overview: {
      eyebrow: 'WORD FROM THE HALL',
      titleStart: 'ANNOUNCEMENTS',
      titleAccent: 'OVERVIEW',
      subtitle:
        "Browse upcoming openings, tastings, and seasonal releases from Old Northmen's Meadery, along with our chronicle of past gatherings.",
    },
    upcoming: {
      eyebrow: 'UPCOMING GATHERINGS',
      titleStart: 'UPCOMING',
      titleAccent: 'EVENTS',
      subtitle:
        'Active announcements and flyers stay listed here until after their event date passes — and automatically appear on the Home page within 30 days of the event.',
    },
    past: {
      eyebrow: 'HALL CHRONICLE',
      titleStart: 'PAST',
      titleAccent: 'EVENTS',
      subtitle:
        'Once an announced gathering has passed, its flyer and highlights are automatically archived here.',
    },
  };

  const heading = headingByView[view] || headingByView.overview;

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#1c1a17]">
      {/* 1. Compact Mobile-First Header */}
      <section className="relative w-full bg-[#1c1a17] pt-20 lg:pt-14 pb-10 px-5 sm:px-10 md:px-16 lg:px-20 border-b border-[#c69f69]/20">
        <div className="max-w-6xl mx-auto">
          <FadeInUp delay={0.05}>
            <p className="text-[#c69f69] tracking-[0.25em] text-xs sm:text-sm font-['Oswald'] font-semibold uppercase mb-3 flex items-center gap-3">
              <span className="w-8 h-[2px] bg-[#c69f69] inline-block" />
              {heading.eyebrow}
            </p>
          </FadeInUp>
          <FadeInUp delay={0.12}>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-[#e6dfcc] leading-none tracking-tight mb-4">
              {heading.titleStart}{' '}
              <span className="text-[#c69f69]">{heading.titleAccent}</span>
            </h1>
          </FadeInUp>
          <FadeInUp delay={0.2}>
            <p className="font-['Inter'] text-base sm:text-lg text-[#e6dfcc]/80 max-w-2xl leading-relaxed">
              {heading.subtitle}
            </p>
          </FadeInUp>

          {/* Overview / Upcoming / Past Navigation Tabs */}
          <FadeInUp delay={0.28}>
            <div className="mt-8 flex flex-wrap gap-3 font-['Oswald'] tracking-wider uppercase">
              <Link
                to="/announcements"
                className={`min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-bold border transition-all inline-flex items-center gap-2 ${
                  view === 'overview'
                    ? 'bg-[#c69f69] text-[#1c1a17] border-[#c69f69]'
                    : 'bg-[#161412] text-[#e6dfcc] border-[#c69f69]/40 hover:border-[#c69f69]'
                }`}
              >
                <span>Overview</span>
                <span className="px-2 py-0.5 rounded-md text-xs bg-black/20">
                  {upcoming.length + past.length}
                </span>
              </Link>
              <Link
                to="/announcements/upcoming"
                className={`min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-bold border transition-all inline-flex items-center gap-2 ${
                  view === 'upcoming'
                    ? 'bg-[#c69f69] text-[#1c1a17] border-[#c69f69]'
                    : 'bg-[#161412] text-[#e6dfcc] border-[#c69f69]/40 hover:border-[#c69f69]'
                }`}
              >
                <span>Upcoming Events</span>
                <span className="px-2 py-0.5 rounded-md text-xs bg-black/20">{upcoming.length}</span>
              </Link>
              <Link
                to="/announcements/past"
                className={`min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-bold border transition-all inline-flex items-center gap-2 ${
                  view === 'past'
                    ? 'bg-[#c69f69] text-[#1c1a17] border-[#c69f69]'
                    : 'bg-[#161412] text-[#e6dfcc] border-[#c69f69]/40 hover:border-[#c69f69]'
                }`}
              >
                <span>Past Events</span>
                <span className="px-2 py-0.5 rounded-md text-xs bg-black/20">{past.length}</span>
              </Link>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* 2. Upcoming Announcements Section */}
      {showUpcoming && (
        <section
          id="upcoming-announcements"
          className={`w-full bg-[#1c1a17] pt-10 px-5 sm:px-10 md:px-16 lg:px-20 ${
            showPast ? 'pb-28 sm:pb-36' : 'pb-16 sm:pb-24 flex-1'
          }`}
        >
          <div className="max-w-6xl mx-auto">
            {view === 'overview' && (
              <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#e6dfcc] tracking-wider">
                  Upcoming Announcements
                </h2>
                <Link
                  to="/announcements/upcoming"
                  className="font-['Oswald'] text-xs sm:text-sm uppercase tracking-widest text-[#c69f69] hover:text-[#e6dfcc] transition-colors"
                >
                  Upcoming Only &rarr;
                </Link>
              </div>
            )}

            {upcoming.length === 0 ? (
              <div className="bg-[#161412] border border-[#c69f69]/30 rounded-2xl p-8 sm:p-12 text-center">
                <p className="font-['Oswald'] text-2xl sm:text-3xl text-[#e6dfcc] uppercase tracking-wider mb-3">
                  More Gatherings Coming Soon
                </p>
                <p className="font-['Inter'] text-base text-[#e6dfcc]/75 max-w-xl mx-auto">
                  Check back soon for upcoming tastings, seasonal releases, and Hall announcements.
                </p>
              </div>
            ) : (
              <div className="space-y-8">
                {upcoming.map((event) => {
                  const flyerSrc = `${import.meta.env.BASE_URL}${event.flyerImg}`;
                  return (
                    <FadeInUp key={event.id} delay={0.08}>
                      <article className="bg-[#161412] border-2 border-[#c69f69]/35 hover:border-[#c69f69]/70 rounded-2xl overflow-hidden shadow-2xl transition-colors">
                        <div className="grid grid-cols-1 md:grid-cols-12 items-center">
                          {/* Flyer Preview */}
                          <div className="md:col-span-5 lg:col-span-4 p-5 sm:p-6 flex flex-col items-center justify-center bg-[#12100e]">
                            <button
                              type="button"
                              onClick={() => setLightboxItem({ ...event, flyerSrc })}
                              className="group relative block w-full max-w-xs focus:outline-none cursor-zoom-in"
                              aria-label={`Enlarge ${event.title} flyer`}
                            >
                              <img
                                src={flyerSrc}
                                alt={event.flyerAlt}
                                className="w-full h-auto rounded-xl border border-[#c69f69]/40 shadow-[0_16px_35px_rgba(0,0,0,0.85)] transition-transform duration-300 group-hover:scale-[1.02]"
                              />
                            </button>
                            <button
                              type="button"
                              onClick={() => setLightboxItem({ ...event, flyerSrc })}
                              className="mt-2 min-h-[40px] px-3 py-1 text-xs font-['Oswald'] tracking-widest uppercase text-[#c69f69] hover:text-[#e6dfcc] transition-colors cursor-pointer"
                            >
                              Quick Zoom ⤢
                            </button>
                          </div>

                          {/* Overview Summary & Actions */}
                          <div className="md:col-span-7 lg:col-span-8 p-6 sm:p-8 lg:p-10 space-y-5">
                            <div className="flex flex-wrap items-center gap-2.5">
                              {event.badge && (
                                <span className="inline-block bg-[#c69f69]/15 border border-[#c69f69]/60 text-[#c69f69] px-3 py-0.5 rounded-md font-['Oswald'] text-xs tracking-[0.2em] uppercase font-bold">
                                  {event.badge}
                                </span>
                              )}
                              <span className="font-['Oswald'] text-xs tracking-widest uppercase text-[#e6dfcc]/65">
                                {event.displayDate}
                              </span>
                            </div>

                            <div>
                              <h3 className="text-3xl sm:text-4xl font-bold text-[#e6dfcc] leading-tight">
                                <Link
                                  to={`/announcements/${event.id}`}
                                  className="hover:text-[#c69f69] transition-colors"
                                >
                                  {event.title}
                                </Link>
                              </h3>
                              {event.location && (
                                <p className="font-['Inter'] text-sm sm:text-base text-[#c69f69] mt-1">
                                  {event.location}
                                </p>
                              )}
                            </div>

                            <p className="font-['Inter'] text-base text-[#e6dfcc]/85 leading-relaxed">
                              {event.summary}
                            </p>

                            {event.schedule?.length > 0 && (
                              <div className="flex flex-wrap gap-3">
                                {event.schedule.map((slot) => (
                                  <div
                                    key={slot.label}
                                    className="bg-[#1c1a17] border border-[#c69f69]/25 rounded-xl px-4 py-2"
                                  >
                                    <p className="font-['Oswald'] text-[11px] text-[#c69f69] tracking-widest uppercase">
                                      {slot.label}
                                    </p>
                                    <p className="font-['Oswald'] text-base text-[#e6dfcc] font-bold">
                                      {slot.time}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            )}

                            <div className="pt-2 flex flex-wrap items-center gap-3">
                              <Link
                                to={`/announcements/${event.id}`}
                                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-3 px-6 py-3 rounded-xl bg-[#c69f69] text-[#1c1a17] font-['Oswald'] text-base font-bold tracking-widest uppercase hover:bg-[#e6dfcc] transition-colors shadow-lg"
                              >
                                <span>View Full Flyer &amp; Details</span>
                                <span className="text-xl">&rarr;</span>
                              </Link>
                              {event.mapUrl && (
                                <a
                                  href={event.mapUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#c69f69]/60 text-[#e6dfcc] font-['Oswald'] text-sm font-bold tracking-widest uppercase hover:border-[#c69f69] hover:text-[#c69f69] transition-colors"
                                >
                                  <span>Open in Maps</span>
                                  <span>&#8599;</span>
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </article>
                    </FadeInUp>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Branded Divider between Upcoming & Past when both are shown */}
      {showUpcoming && showPast && <NorseSectionDivider />}

      {/* 3. Connected Past Events Archive */}
      {showPast && (
        <section
          id="past-events"
          className="w-full bg-[#e6dfcc] text-[#1c1a17] py-16 sm:py-24 px-5 sm:px-10 md:px-16 lg:px-20 border-b-[8px] border-[#1c1a17] flex-1"
        >
          <div className="max-w-6xl mx-auto">
            <FadeInUp delay={0.05}>
              <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
                <div>
                  <p className="text-[#916d3b] tracking-[0.25em] text-xs sm:text-sm font-['Oswald'] font-bold uppercase mb-2">
                    HALL CHRONICLE
                  </p>
                  <h2 className="text-4xl sm:text-5xl font-bold text-[#1c1a17] leading-none">
                    PAST EVENTS
                  </h2>
                </div>
                {view === 'overview' && (
                  <Link
                    to="/announcements/past"
                    className="font-['Oswald'] text-xs sm:text-sm uppercase tracking-widest text-[#916d3b] hover:text-[#1c1a17] font-bold transition-colors"
                  >
                    Past Events Archive &rarr;
                  </Link>
                )}
              </div>
              <p className="font-['Inter'] text-base sm:text-lg text-[#2c2a27]/85 max-w-2xl leading-relaxed mb-10">
                Every gathering we announce becomes part of the Old Northmen&apos;s Mead story. Once an event passes, its flyer and highlights move here automatically.
              </p>
            </FadeInUp>

            {past.length === 0 ? (
              <FadeInUp delay={0.12}>
                <div className="bg-[#d8cfaa] border-2 border-[#1c1a17]/20 rounded-2xl p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  <div className="max-w-xl">
                    <p className="font-['Oswald'] text-xs tracking-[0.2em] uppercase text-[#916d3b] font-bold mb-2">
                      THE CHRONICLE BEGINS SOON
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#1c1a17] mb-3">
                      Our Inaugural Gathering Awaits
                    </h3>
                    <p className="font-['Inter'] text-base text-[#2c2a27] leading-relaxed">
                      No past events yet — our very first doors-open celebration is coming up on{' '}
                      <strong>Saturday, January 30, 2027</strong>. After each gathering, flyers and memories will be archived right here.
                    </p>
                  </div>
                  <Link
                    to="/announcements/upcoming"
                    className="shrink-0 min-h-[44px] inline-flex items-center px-6 py-3 rounded-xl bg-[#1c1a17] text-[#e6dfcc] font-['Oswald'] text-sm font-bold tracking-widest uppercase hover:bg-[#c69f69] hover:text-[#1c1a17] transition-colors"
                  >
                    View Upcoming Events &rarr;
                  </Link>
                </div>
              </FadeInUp>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {past.map((event) => {
                  const flyerSrc = event.flyerImg
                    ? `${import.meta.env.BASE_URL}${event.flyerImg}`
                    : null;
                  return (
                    <FadeInUp key={event.id} delay={0.08}>
                      <article className="bg-[#d8cfaa] border-2 border-[#1c1a17]/20 rounded-2xl overflow-hidden shadow-lg flex flex-col h-full">
                        {flyerSrc && (
                          <button
                            type="button"
                            onClick={() => setLightboxItem({ ...event, flyerSrc })}
                            className="w-full bg-[#161412] p-4 flex justify-center cursor-zoom-in focus:outline-none"
                            aria-label={`View ${event.title} flyer`}
                          >
                            <img
                              src={flyerSrc}
                              alt={event.flyerAlt}
                              className="max-h-80 w-auto object-contain rounded-lg"
                            />
                          </button>
                        )}
                        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                          <div>
                            <p className="font-['Oswald'] text-xs tracking-widest uppercase text-[#916d3b] font-bold">
                              {event.displayDate}
                            </p>
                            <h3 className="text-2xl sm:text-3xl font-bold text-[#1c1a17] mt-1">
                              <Link
                                to={`/announcements/${event.id}`}
                                className="hover:text-[#916d3b] transition-colors"
                              >
                                {event.title}
                              </Link>
                            </h3>
                            {event.location && (
                              <p className="font-['Inter'] text-sm text-[#2c2a27]/80 mt-1">
                                {event.location}
                              </p>
                            )}
                            <p className="font-['Inter'] text-base text-[#2c2a27] leading-relaxed mt-3">
                              {event.recap || event.summary}
                            </p>
                          </div>
                          <div>
                            <Link
                              to={`/announcements/${event.id}`}
                              className="inline-flex items-center gap-2 font-['Oswald'] text-xs font-bold uppercase tracking-widest text-[#1c1a17] hover:text-[#916d3b]"
                            >
                              View Event &amp; Flyer &rarr;
                            </Link>
                          </div>
                        </div>
                      </article>
                    </FadeInUp>
                  );
                })}
              </div>
            )}

            {/* Next-Step Marketing Flow Links */}
            <div className="mt-14 pt-10 border-t border-[#1c1a17]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="font-['Oswald'] text-lg sm:text-xl uppercase tracking-wider text-[#1c1a17]">
                Continue Exploring Old Northmen&apos;s Mead
              </p>
              <div className="flex flex-wrap gap-3 font-['Oswald'] uppercase tracking-widest text-sm">
                <Link
                  to="/profiles"
                  className="min-h-[44px] inline-flex items-center px-5 py-2.5 rounded-xl bg-[#1c1a17] text-[#e6dfcc] font-bold hover:bg-[#c69f69] hover:text-[#1c1a17] transition-colors"
                >
                  The Five Profiles &rarr;
                </Link>
                <Link
                  to="/craft"
                  className="min-h-[44px] inline-flex items-center px-5 py-2.5 rounded-xl border-2 border-[#1c1a17] text-[#1c1a17] font-bold hover:bg-[#1c1a17] hover:text-[#e6dfcc] transition-colors"
                >
                  The Craft &rarr;
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Full-Size Flyer Lightbox Modal */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxItem.title} flyer`}
        >
          <button
            type="button"
            onClick={() => setLightboxItem(null)}
            className="fixed top-4 right-4 z-50 w-12 h-12 rounded-full bg-[#161412] border-2 border-[#c69f69] text-[#c69f69] hover:bg-[#c69f69] hover:text-[#161412] flex items-center justify-center text-xl font-bold transition-colors cursor-pointer"
            aria-label="Close flyer preview"
          >
            ✕
          </button>
          <img
            src={lightboxItem.flyerSrc}
            alt={lightboxItem.flyerAlt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-full w-auto object-contain rounded-xl border border-[#c69f69]/50 shadow-2xl cursor-default"
          />
        </div>
      )}
    </div>
  );
};

export default Announcements;
