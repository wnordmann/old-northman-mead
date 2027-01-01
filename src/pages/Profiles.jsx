import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import NorseSectionDivider from '../components/NorseSectionDivider';
import { flavorList } from '../data/profiles';

const FadeInUp = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.6, delay, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
);

const Profiles = () => {
  const scrollToProfile = (id) => {
    const el = document.getElementById(`card-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#1c1a17]">
      {/* 1. Compact Mobile-First Hero */}
      <section className="relative w-full bg-[#1c1a17] pt-20 lg:pt-14 pb-10 px-5 sm:px-10 md:px-16 lg:px-20 border-b border-[#c69f69]/20">
        <div className="max-w-6xl mx-auto">
          <FadeInUp delay={0.05}>
            <p className="text-[#c69f69] tracking-[0.25em] text-xs sm:text-sm font-['Oswald'] font-semibold uppercase mb-3 flex items-center gap-3">
              <span className="w-8 h-[2px] bg-[#c69f69] inline-block" />
              THE MEAD HALL COLLECTION
            </p>
          </FadeInUp>
          <FadeInUp delay={0.15}>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-[#e6dfcc] leading-none tracking-tight mb-4">
              THE FIVE <span className="text-[#c69f69]">PROFILES</span>
            </h1>
          </FadeInUp>
          <FadeInUp delay={0.25}>
            <p className="font-['Inter'] text-base sm:text-lg text-[#e6dfcc]/85 max-w-2xl leading-relaxed">
              Built upon one foundation of raw honey, pure water, yeast, and Meadowsweet, each expression reveals a distinct path through the same Nordic tradition.
            </p>
          </FadeInUp>

          {/* Quick-Jump Pills (44px+ touch targets) */}
          <FadeInUp delay={0.35}>
            <div className="mt-8 flex flex-wrap gap-2.5 font-['Oswald'] tracking-wider uppercase">
              {flavorList.map((mead) => (
                <button
                  key={mead.id}
                  type="button"
                  onClick={() => scrollToProfile(mead.id)}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#161412] border border-[#c69f69]/35 text-[#e6dfcc] text-xs sm:text-sm hover:border-[#c69f69] hover:text-[#c69f69] transition-colors cursor-pointer flex items-center gap-2"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: mead.color }}
                  />
                  <span>{mead.title}</span>
                </button>
              ))}
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* 2. Five Profiles Cards Showcase */}
      <section className="w-full bg-[#1c1a17] pt-10 pb-28 sm:pt-14 sm:pb-36 px-5 sm:px-10 md:px-16 lg:px-24">
        <div className="max-w-6xl mx-auto space-y-8 sm:space-y-10">
          {flavorList.map((mead, index) => (
            <FadeInUp key={mead.id} delay={0.05 * Math.min(index, 3)}>
              <article
                id={`card-${mead.id}`}
                className="scroll-mt-20 bg-[#161412] border-2 border-[#c69f69]/30 hover:border-[#c69f69]/70 rounded-2xl overflow-hidden shadow-2xl transition-colors"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 items-center">
                  {/* Bottle Showcase */}
                  <div className="md:col-span-4 relative flex items-center justify-center p-8 sm:p-10 bg-[#12100e] overflow-hidden">
                    <div
                      className="absolute w-44 h-44 rounded-full blur-3xl opacity-30 pointer-events-none"
                      style={{ backgroundColor: mead.color }}
                    />
                    <Link
                      to={`/profile/${mead.id}`}
                      className="relative z-10 block focus:outline-none group"
                      aria-label={`View ${mead.title} profile`}
                    >
                      <img
                        src={mead.bottleImg}
                        alt={mead.title}
                        className="h-64 sm:h-72 md:h-80 w-auto object-contain rounded-xl border border-[#c69f69]/30 drop-shadow-[0_18px_35px_rgba(0,0,0,0.85)] transition-transform duration-300 group-hover:scale-105"
                      />
                    </Link>
                  </div>

                  {/* Expression Overview Details */}
                  <div className="md:col-span-8 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#e6dfcc] leading-none">
                          {mead.title}
                        </h2>
                        <span
                          className="font-['Oswald'] text-xl sm:text-2xl uppercase tracking-wider font-semibold"
                          style={{ color: mead.color }}
                        >
                          {mead.subtitle}
                        </span>
                      </div>

                      <p className="font-['Inter'] text-base sm:text-lg text-[#e6dfcc]/85 leading-relaxed mt-3">
                        {mead.description}
                      </p>

                      {/* Key Specs Row */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 mt-5 font-['Oswald']">
                        <div className="bg-[#1c1a17] border border-[#c69f69]/25 rounded-xl p-3 text-center">
                          <p className="text-[11px] text-[#c69f69] uppercase tracking-wider">ABV</p>
                          <p className="text-lg sm:text-xl text-[#e6dfcc] font-bold mt-0.5">{mead.abv}</p>
                        </div>
                        <div className="bg-[#1c1a17] border border-[#c69f69]/25 rounded-xl p-3 text-center">
                          <p className="text-[11px] text-[#c69f69] uppercase tracking-wider">Style</p>
                          <p className="text-sm sm:text-base text-[#e6dfcc] font-bold mt-1 leading-tight">
                            {mead.sweetness}
                          </p>
                        </div>
                        <div className="col-span-2 sm:col-span-1 bg-[#1c1a17] border border-[#c69f69]/25 rounded-xl p-3 text-center">
                          <p className="text-[11px] text-[#c69f69] uppercase tracking-wider">Cask</p>
                          <p className="text-xs sm:text-sm text-[#e6dfcc] font-bold mt-1 leading-tight">
                            {mead.barrel}
                          </p>
                        </div>
                      </div>

                      {/* Compact Sensory Snapshot */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 font-['Oswald']">
                        {[
                          { label: 'Sweetness', value: mead.sensory.sweetness },
                          { label: 'Oak Depth', value: mead.sensory.oak },
                          { label: 'Botanical', value: mead.sensory.botanical },
                          { label: 'Spice', value: mead.sensory.spice },
                        ].map((metric) => (
                          <div key={metric.label}>
                            <div className="flex justify-between text-[11px] uppercase tracking-wider text-[#e6dfcc]/80 mb-1">
                              <span>{metric.label}</span>
                              <span className="text-[#c69f69] font-bold">{metric.value}%</span>
                            </div>
                            <div className="w-full h-2 bg-black/60 rounded-full overflow-hidden border border-[#c69f69]/25">
                              <div
                                className="h-full rounded-full"
                                style={{
                                  width: `${metric.value}%`,
                                  backgroundColor: mead.color,
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Tasting Notes */}
                      <div className="flex flex-wrap gap-2 mt-5">
                        {mead.notes.map((note) => (
                          <span
                            key={note}
                            className="px-3 py-1 rounded-lg bg-[#1c1a17] border border-[#c69f69]/30 text-xs font-['Oswald'] tracking-wider uppercase text-[#e6dfcc]/90"
                          >
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Primary CTA */}
                    <div className="pt-2">
                      <Link
                        to={`/profile/${mead.id}`}
                        className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-3 px-6 py-3 rounded-xl bg-[#c69f69] text-[#1c1a17] font-['Oswald'] text-base font-bold tracking-widest uppercase hover:bg-[#e6dfcc] transition-colors shadow-lg"
                      >
                        <span>Explore {mead.title}</span>
                        <span className="text-xl">&rarr;</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </FadeInUp>
          ))}
        </div>
      </section>

      {/* Branded Transition Into Parchment Guide */}
      <NorseSectionDivider />

      {/* 3. Quick Tasting Guide & Next Steps */}
      <section className="w-full bg-[#e6dfcc] text-[#1c1a17] py-16 sm:py-24 px-5 sm:px-10 md:px-16 lg:px-24 border-b-[8px] border-[#1c1a17]">
        <div className="max-w-6xl mx-auto">
          <FadeInUp delay={0.05}>
            <p className="text-[#916d3b] tracking-[0.25em] text-xs sm:text-sm font-['Oswald'] font-bold uppercase mb-2">
              FIND YOUR POUR
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold text-[#1c1a17] leading-none mb-4">
              AT A GLANCE
            </h2>
            <p className="font-['Inter'] text-base sm:text-lg text-[#2c2a27]/85 max-w-2xl leading-relaxed mb-10">
              Whether you prefer crisp botanicals, bright citrus and oak, or rich spiced honey, each profile is crafted to shine alongside good food and fellowship.
            </p>
          </FadeInUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {flavorList.map((mead) => (
              <Link
                key={mead.id}
                to={`/profile/${mead.id}`}
                className="group bg-[#d8cfaa] border-2 border-[#1c1a17]/15 hover:border-[#1c1a17] rounded-2xl p-5 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-2xl font-bold text-[#1c1a17] group-hover:text-[#916d3b] transition-colors">
                      {mead.title}
                    </h3>
                    <span className="font-['Oswald'] text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#1c1a17] text-[#e6dfcc]">
                      {mead.abv}
                    </span>
                  </div>
                  <p className="font-['Oswald'] text-xs uppercase tracking-widest text-[#916d3b] font-bold mb-3">
                    {mead.sweetness} &bull; {mead.subtitle}
                  </p>
                  <p className="font-['Inter'] text-sm text-[#2c2a27] leading-relaxed">
                    <strong>Best with:</strong> {mead.pairings.join(', ')}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-2 font-['Oswald'] text-xs font-bold uppercase tracking-widest text-[#1c1a17] group-hover:text-[#916d3b]">
                  Full Profile &amp; Pairings &rarr;
                </span>
              </Link>
            ))}
          </div>

          {/* Next-Step Narrative CTAs */}
          <div className="mt-14 pt-10 border-t border-[#1c1a17]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="font-['Oswald'] text-lg sm:text-xl uppercase tracking-wider text-[#1c1a17]">
              Continue the Journey
            </p>
            <div className="flex flex-wrap gap-3 font-['Oswald'] uppercase tracking-widest text-sm">
              <Link
                to="/craft"
                className="min-h-[44px] inline-flex items-center px-5 py-2.5 rounded-xl bg-[#1c1a17] text-[#e6dfcc] font-bold hover:bg-[#c69f69] hover:text-[#1c1a17] transition-colors"
              >
                Explore The Craft &rarr;
              </Link>
              <Link
                to="/announcements"
                className="min-h-[44px] inline-flex items-center px-5 py-2.5 rounded-xl border-2 border-[#1c1a17] text-[#1c1a17] font-bold hover:bg-[#1c1a17] hover:text-[#e6dfcc] transition-colors"
              >
                Upcoming Gatherings &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Profiles;
