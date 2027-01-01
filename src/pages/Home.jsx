import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import NorseSectionDivider from '../components/NorseSectionDivider';
import { getHomeFeaturedAnnouncements, partitionAnnouncements } from '../data/announcements';

const FadeInUp = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ duration: 0.65, delay, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
);

const credoPillars = [
  { title: 'Rooted in Heritage', detail: 'Honoring Nordic tradition in every batch.' },
  { title: 'Forged Through Necessity', detail: 'Pure craft with no shortcuts or fillers.' },
  { title: 'Shared in Fellowship', detail: 'Brewed to bring friends and family together.' },
  { title: 'Guided by Honor', detail: 'Unwavering devotion to quality and truth.' },
];

const Home = () => {
  const { upcoming } = partitionAnnouncements();
  const featuredAnnouncements = getHomeFeaturedAnnouncements();
  const featuredAnnouncement = featuredAnnouncements[0] || null;

  return (
    <div className="flex flex-col w-full bg-[#1c1a17]">
      {/* 1. Hero Section */}
      <section
        className={`relative min-h-[85vh] lg:min-h-[92vh] w-full flex items-center bg-[#1c1a17] overflow-hidden pt-24 lg:pt-16 ${
          featuredAnnouncement ? 'pb-14 sm:pb-20' : 'pb-28 sm:pb-36'
        }`}
      >
        {/* Full-bleed woodcut Mead Hall Hero */}
        <div className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.04 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.8, ease: 'easeOut' }}
            src={`${import.meta.env.BASE_URL}assets/home_hero.jpg`}
            alt="Ancient timber Nordic Mead Hall along a misty fjord shore"
            className="w-full h-full object-cover object-[72%_center] md:object-center opacity-90"
          />
          {/* Smooth left + top + bottom atmospheric gradients for crisp text contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1c1a17] via-[#1c1a17]/80 to-[#1c1a17]/20 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1c1a17] via-transparent to-[#1c1a17]/50 pointer-events-none" />
        </div>

        {/* Hero Copy */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-10 md:px-14 lg:px-20">
          <div className="max-w-3xl">
            <FadeInUp delay={0.1}>
              <p className="font-['Oswald'] text-[#c69f69] tracking-[0.28em] text-xs sm:text-sm md:text-base font-bold mb-4 uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] flex items-center gap-3">
                <span className="w-8 h-[2px] bg-[#c69f69] inline-block" />
                WELCOME TO THE HALL
              </p>
            </FadeInUp>

            <FadeInUp delay={0.2}>
              <h1 className="text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-extrabold text-[#e6dfcc] leading-[0.95] mb-6 tracking-tight drop-shadow-[0_10px_25px_rgba(0,0,0,0.95)]">
                OLD NORTHMEN&apos;S
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e6dfcc] via-[#c69f69] to-[#e6dfcc]">
                  MEAD
                </span>
              </h1>
            </FadeInUp>

            <FadeInUp delay={0.3}>
              <p className="text-base sm:text-xl md:text-2xl font-['Inter'] font-semibold text-[#e6dfcc] uppercase tracking-wider drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)] max-w-xl border-l-4 border-[#c69f69] pl-5 py-2.5 bg-[#161412]/55 backdrop-blur-sm rounded-r-xl">
                Rooted in Heritage.
                <br />
                Forged through necessity.
              </p>
            </FadeInUp>

            <FadeInUp delay={0.4}>
              <div className="mt-8 flex flex-wrap gap-3 font-['Oswald'] uppercase tracking-widest">
                <Link
                  to="/profiles"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-3 px-6 py-3 rounded-xl bg-[#c69f69] text-[#1c1a17] text-sm sm:text-base font-bold hover:bg-[#e6dfcc] transition-colors shadow-2xl"
                >
                  <span>Explore the Five Profiles</span>
                  <span className="text-lg">&rarr;</span>
                </Link>
                <Link
                  to="/craft"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#161412]/80 border border-[#c69f69]/60 text-[#e6dfcc] text-sm sm:text-base font-bold hover:border-[#c69f69] hover:text-[#c69f69] transition-colors backdrop-blur-sm"
                >
                  <span>Discover The Craft</span>
                </Link>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* 1b. Upcoming Event Teaser (Auto-shows within 30 days & auto-hides after event date) */}
      {featuredAnnouncement && (
        <section
          aria-label="Upcoming Announcement Teaser"
          className="relative w-full bg-[#1c1a17] pt-6 pb-24 sm:pt-8 sm:pb-32 px-5 sm:px-10 md:px-14 lg:px-20 border-t border-[#c69f69]/20"
        >
          <div className="max-w-5xl mx-auto">
            <FadeInUp delay={0.1}>
              <Link
                to={`/announcements/${featuredAnnouncement.id}`}
                className="group block bg-[#161412] border border-[#c69f69]/45 hover:border-[#c69f69] rounded-2xl p-4 sm:p-6 shadow-2xl transition-all"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
                  <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                    {/* Compact Flyer Teaser Thumbnail */}
                    {featuredAnnouncement.flyerImg && (
                      <img
                        src={`${import.meta.env.BASE_URL}${featuredAnnouncement.flyerImg}`}
                        alt={featuredAnnouncement.title}
                        className="w-20 sm:w-24 h-26 sm:h-30 object-cover rounded-lg border border-[#c69f69]/40 shadow-lg shrink-0 transition-transform duration-300 group-hover:scale-105"
                      />
                    )}

                    {/* Minimal Teaser Copy */}
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-['Oswald'] text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#c69f69] font-semibold">
                          UPCOMING AT THE HALL
                        </span>
                        {featuredAnnouncement.badge && (
                          <span className="bg-[#c69f69]/15 border border-[#c69f69]/55 text-[#c69f69] px-2.5 py-0.5 rounded font-['Oswald'] text-[10px] tracking-[0.18em] uppercase font-bold">
                            {featuredAnnouncement.badge}
                          </span>
                        )}
                      </div>

                      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#e6dfcc] leading-tight group-hover:text-[#c69f69] transition-colors">
                        {featuredAnnouncement.title}
                      </h2>

                      <p className="font-['Oswald'] text-sm sm:text-base text-[#d8cfaa] tracking-wider uppercase">
                        {featuredAnnouncement.displayDate}
                      </p>
                    </div>
                  </div>

                  {/* Single Clear CTA to Full Details */}
                  <span className="w-full sm:w-auto shrink-0 min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#c69f69] text-[#1c1a17] font-['Oswald'] text-sm font-bold tracking-widest uppercase group-hover:bg-[#e6dfcc] transition-colors shadow-lg">
                    <span>Full Details &amp; Flyer</span>
                    <span className="text-lg transition-transform group-hover:translate-x-0.5">&rarr;</span>
                  </span>
                </div>
              </Link>

              {upcoming.length > 1 && (
                <p className="mt-3 text-right font-['Oswald'] text-xs tracking-widest uppercase text-[#c69f69]">
                  <Link to="/announcements" className="hover:text-[#e6dfcc] transition-colors">
                    + {upcoming.length - 1} more upcoming gathering
                    {upcoming.length - 1 > 1 ? 's' : ''} &rarr;
                  </Link>
                </p>
              )}
            </FadeInUp>
          </div>
        </section>
      )}

      {/* Creative Organic Norse Divider Seal */}
      <NorseSectionDivider />

      {/* 2. The Craft Section */}
      <section className="relative w-full bg-[#e6dfcc] text-[#1c1a17] border-b-[6px] border-[#1c1a17] py-14 sm:py-20 lg:py-24 px-5 sm:px-10 md:px-14 lg:px-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Artwork */}
          <div className="md:col-span-7">
            <FadeInUp delay={0.05}>
              <div className="rounded-2xl overflow-hidden border-2 border-[#1c1a17]/15 shadow-2xl bg-[#e6dfcc]">
                <img
                  src={`${import.meta.env.BASE_URL}assets/home_craft.jpg`}
                  alt="Woodcut illustration of artisan hands pouring golden amber mead into a carved wooden cup"
                  className="w-full h-auto object-cover block"
                />
              </div>
            </FadeInUp>
          </div>

          {/* Copy */}
          <div className="md:col-span-5 flex flex-col justify-center space-y-5">
            <FadeInUp delay={0.1}>
              <p className="font-['Oswald'] text-[#8c6735] tracking-[0.25em] font-bold text-xs sm:text-sm uppercase">
                THE CRAFT
              </p>
            </FadeInUp>
            <FadeInUp delay={0.2}>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1c1a17] leading-[0.95]">
                TRADITION
                <br />
                POURED.
              </h2>
            </FadeInUp>
            <FadeInUp delay={0.3}>
              <p className="font-['Inter'] text-base sm:text-lg lg:text-xl text-[#2c2a27] leading-relaxed">
                Mead born from nature&apos;s finest raw honey, pure spring water, and time-honored Nordic fermentation practices — never rushed, never diluted.
              </p>
            </FadeInUp>
            <FadeInUp delay={0.4}>
              <div className="pt-2">
                <Link
                  to="/craft"
                  className="min-h-[48px] inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-[#1c1a17] text-[#e6dfcc] font-['Oswald'] text-sm sm:text-base font-bold tracking-widest uppercase hover:bg-[#8c6735] transition-colors shadow-lg"
                >
                  <span>Explore the Craft</span>
                  <span className="text-xl">&rarr;</span>
                </Link>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* 3. Nature's Gift Section */}
      <section className="relative w-full bg-[#1c1a17] text-[#e6dfcc] border-b border-[#c69f69]/20 py-14 sm:py-20 lg:py-24 px-5 sm:px-10 md:px-14 lg:px-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Artwork (Right on desktop, Top on mobile) */}
          <div className="md:col-span-7 md:order-2">
            <FadeInUp delay={0.05}>
              <div className="rounded-2xl overflow-hidden border border-[#c69f69]/30 shadow-2xl bg-[#161412]">
                <img
                  src={`${import.meta.env.BASE_URL}assets/home_nature.jpg`}
                  alt="Botanical woodcut illustration of wild Meadowsweet blossoms"
                  className="w-full h-auto object-cover block"
                />
              </div>
            </FadeInUp>
          </div>

          {/* Copy (Left on desktop, Below artwork on mobile) */}
          <div className="md:col-span-5 md:order-1 flex flex-col justify-center space-y-5">
            <FadeInUp delay={0.1}>
              <p className="font-['Oswald'] text-[#c69f69] tracking-[0.25em] font-bold text-xs sm:text-sm uppercase">
                BOTANICAL HEART
              </p>
            </FadeInUp>
            <FadeInUp delay={0.2}>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#e6dfcc] leading-[0.95]">
                NATURE&apos;S
                <br />
                GIFT.
              </h2>
            </FadeInUp>
            <FadeInUp delay={0.3}>
              <p className="font-['Oswald'] text-xl sm:text-2xl text-[#c69f69] tracking-wider uppercase leading-snug">
                Meadowsweet at our core.
              </p>
              <p className="font-['Inter'] text-base sm:text-lg text-[#e6dfcc]/85 leading-relaxed mt-3">
                Pure. Delicate. Essential. Introduced during primary fermentation, wild Meadowsweet anchors every expression with subtle floral balance and depth.
              </p>
            </FadeInUp>
            <FadeInUp delay={0.4}>
              <div className="pt-2">
                <Link
                  to="/craft"
                  className="min-h-[48px] inline-flex items-center gap-3 px-6 py-3 rounded-xl border-2 border-[#c69f69] text-[#e6dfcc] font-['Oswald'] text-sm sm:text-base font-bold tracking-widest uppercase hover:bg-[#c69f69] hover:text-[#1c1a17] transition-colors"
                >
                  <span>Our Ingredients</span>
                  <span className="text-xl">&rarr;</span>
                </Link>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* 4. The Five Expressions Section */}
      <section className="relative w-full bg-[#d8cfaa] text-[#1c1a17] border-b-[6px] border-[#1c1a17] py-14 sm:py-20 lg:py-24 px-5 sm:px-10 md:px-14 lg:px-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Artwork */}
          <div className="md:col-span-6 lg:col-span-5">
            <FadeInUp delay={0.05}>
              <div className="rounded-2xl overflow-hidden border-2 border-[#1c1a17]/20 shadow-2xl max-w-md mx-auto">
                <img
                  src={`${import.meta.env.BASE_URL}assets/home_expressions.png`}
                  alt="Woodcut portrait of the Founder of Old Northmen's Mead"
                  className="w-full h-auto object-cover block"
                />
              </div>
            </FadeInUp>
          </div>

          {/* Copy & Expression List */}
          <div className="md:col-span-6 lg:col-span-7 flex flex-col justify-center space-y-5">
            <FadeInUp delay={0.1}>
              <p className="font-['Oswald'] text-[#8c6735] tracking-[0.25em] font-bold text-xs sm:text-sm uppercase">
                THE MEAD HALL COLLECTION
              </p>
            </FadeInUp>
            <FadeInUp delay={0.15}>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1c1a17] leading-[0.95]">
                THE FIVE
                <br />
                EXPRESSIONS
              </h2>
            </FadeInUp>
            <FadeInUp delay={0.2}>
              <p className="font-['Inter'] text-base sm:text-lg text-[#2c2a27] leading-relaxed max-w-xl">
                Built upon one foundation of honey, water, yeast, and Meadowsweet, the Five Expressions reveal five distinct paths through the same tradition.
              </p>
            </FadeInUp>
            <FadeInUp delay={0.3}>
              <ul className="divide-y divide-[#1c1a17]/15 border-y border-[#1c1a17]/15 font-['Inter'] text-base sm:text-lg">
                {[
                  { to: '/profile/oak-n-orange', name: 'Oak-N-Orange', verb: 'welcomes.' },
                  { to: '/profile/odrerir', name: 'Óðrerir', verb: 'inspires.' },
                  { to: '/profile/herbal', name: 'Herbal', verb: 'restores.' },
                  { to: '/profile/apple-spiced', name: 'Apple-Spiced', verb: 'illuminates.' },
                  { to: '/profile/holiday-spiced', name: 'Holiday-Spiced', verb: 'reflects.' },
                ].map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="min-h-[44px] py-2.5 flex items-center justify-between gap-4 group hover:pl-1.5 transition-all"
                    >
                      <span>
                        <strong className="font-['Oswald'] uppercase tracking-wider text-[#8c6735] group-hover:text-[#1c1a17] transition-colors mr-2">
                          {item.name}
                        </strong>
                        <span className="text-[#2c2a27]">{item.verb}</span>
                      </span>
                      <span className="text-[#8c6735] group-hover:translate-x-1 transition-transform">
                        &rarr;
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </FadeInUp>
            <FadeInUp delay={0.4}>
              <div className="pt-2">
                <Link
                  to="/profiles"
                  className="min-h-[48px] inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-[#1c1a17] text-[#e6dfcc] font-['Oswald'] text-sm sm:text-base font-bold tracking-widest uppercase hover:bg-[#8c6735] transition-colors shadow-lg"
                >
                  <span>Explore the Collection</span>
                  <span className="text-xl">&rarr;</span>
                </Link>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* 5. Fellowship Section */}
      <section
        id="fellowship"
        className="scroll-mt-8 relative w-full bg-[#1c1a17] text-[#e6dfcc] border-b border-[#c69f69]/20 py-14 sm:py-20 lg:py-24 px-5 sm:px-10 md:px-14 lg:px-20"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Artwork (Right on desktop, Top on mobile) */}
          <div className="md:col-span-7 md:order-2">
            <FadeInUp delay={0.05}>
              <div className="rounded-2xl overflow-hidden border border-[#c69f69]/30 shadow-2xl bg-[#161412]">
                <img
                  src={`${import.meta.env.BASE_URL}assets/home_shared.jpg`}
                  alt="Woodcut illustration of companions toasting mead around a candlelit feast table in the Mead Hall"
                  className="w-full h-auto object-cover block"
                />
              </div>
            </FadeInUp>
          </div>

          {/* Copy (Left on desktop, Below artwork on mobile) */}
          <div className="md:col-span-5 md:order-1 flex flex-col justify-center space-y-5">
            <FadeInUp delay={0.1}>
              <p className="font-['Oswald'] text-[#c69f69] tracking-[0.25em] font-bold text-xs sm:text-sm uppercase">
                FELLOWSHIP
              </p>
            </FadeInUp>
            <FadeInUp delay={0.2}>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#e6dfcc] leading-[0.95]">
                MEAD IS MEANT
                <br />
                TO BE SHARED.
              </h2>
            </FadeInUp>
            <FadeInUp delay={0.3}>
              <p className="font-['Oswald'] text-lg sm:text-2xl text-[#c69f69] tracking-wider uppercase leading-relaxed">
                Between friends.
                <br />
                Between family.
                <br />
                Between allies.
                <br />
                In fellowship.
              </p>
            </FadeInUp>
            <FadeInUp delay={0.4}>
              <div className="pt-2">
                <Link
                  to="/announcements"
                  className="min-h-[48px] inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-[#c69f69] text-[#1c1a17] font-['Oswald'] text-sm sm:text-base font-bold tracking-widest uppercase hover:bg-[#e6dfcc] transition-colors shadow-lg"
                >
                  <span>Join Us at the Hall</span>
                  <span className="text-xl">&rarr;</span>
                </Link>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* 6. Founder's Credo Section */}
      <section
        id="credo"
        className="scroll-mt-8 relative w-full bg-[#e6dfcc] text-[#1c1a17] py-14 sm:py-20 lg:py-24 px-5 sm:px-10 md:px-14 lg:px-20"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Artwork (Right on desktop, Top on mobile) */}
          <div className="md:col-span-6 md:order-2">
            <FadeInUp delay={0.05}>
              <div className="rounded-2xl overflow-hidden border-2 border-[#1c1a17]/15 shadow-2xl">
                <img
                  src={`${import.meta.env.BASE_URL}assets/home_credo.jpg`}
                  alt="Woodcut illustration of a hand-carved oak timber pillar with Norse knotwork and compass rune"
                  className="w-full h-auto object-cover block"
                />
              </div>
            </FadeInUp>
          </div>

          {/* Copy & Four Pillars */}
          <div className="md:col-span-6 md:order-1 flex flex-col justify-center space-y-6">
            <FadeInUp delay={0.1}>
              <p className="font-['Oswald'] text-[#8c6735] tracking-[0.25em] font-bold text-xs sm:text-sm uppercase">
                THE FOUNDER&apos;S CREDO
              </p>
              <h2 className="text-4xl sm:text-5xl font-bold text-[#1c1a17] leading-[1.02] mt-2">
                WE DO NOT SEEK GLORY.
                <br />
                WE SEEK MEANING.
              </h2>
            </FadeInUp>

            <FadeInUp delay={0.2}>
              <p className="font-['Inter'] text-base sm:text-lg leading-relaxed text-[#2c2a27]">
                The bond of Old Northmen&apos;s Mead is the hidden thread within — strength behind the word, and honor in the harmony.
              </p>
            </FadeInUp>

            <FadeInUp delay={0.3}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {credoPillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="bg-[#d8cfaa] border border-[#1c1a17]/15 rounded-xl p-4"
                  >
                    <p className="font-['Oswald'] text-sm font-bold tracking-wider uppercase text-[#8c6735]">
                      {pillar.title}
                    </p>
                    <p className="font-['Inter'] text-sm text-[#2c2a27] mt-1 leading-snug">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </FadeInUp>

            <FadeInUp delay={0.4}>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/craft"
                  className="min-h-[48px] inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-[#1c1a17] text-[#e6dfcc] font-['Oswald'] text-sm sm:text-base font-bold tracking-widest uppercase hover:bg-[#8c6735] transition-colors"
                >
                  <span>Read Our Craft Story</span>
                  <span className="text-lg">&rarr;</span>
                </Link>
                <Link
                  to="/announcements"
                  className="min-h-[48px] inline-flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-[#1c1a17] text-[#1c1a17] font-['Oswald'] text-sm sm:text-base font-bold tracking-widest uppercase hover:bg-[#1c1a17] hover:text-[#e6dfcc] transition-colors"
                >
                  <span>Upcoming Events</span>
                </Link>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
