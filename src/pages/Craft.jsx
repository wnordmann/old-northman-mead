import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import NorseSectionDivider from '../components/NorseSectionDivider';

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

const foundationIngredients = [
  { name: 'Raw Honey', note: 'Unfiltered, golden, and rich with natural floral character.' },
  { name: 'Spring Water', note: 'Clean, balanced water that lets honey and herbs shine.' },
  { name: 'Artisan Yeast', note: 'Guided gently through unhurried primary fermentation.' },
  { name: 'Natural Nutrients', note: 'Nourishing a clean, healthy, complete ferment.' },
  { name: 'Meadowsweet', note: 'The botanical heart of every Old Northmen’s Mead expression.' },
];

const onmStandards = [
  'One Foundation',
  'Five Expressions',
  'Natural Ingredients',
  'Traditional Methods',
  'No Shortcuts',
  'No Compromises',
];

const Craft = () => {
  return (
    <div className="flex flex-col w-full bg-[#1c1a17]">
      {/* 1. Hero Section */}
      <section className="relative min-h-[75vh] lg:min-h-[85vh] w-full flex items-center bg-[#1c1a17] overflow-hidden pt-24 pb-28 sm:pb-36 lg:pt-16">
        <div className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.04 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.8, ease: 'easeOut' }}
            src={`${import.meta.env.BASE_URL}assets/craft_hero.jpg`}
            alt="Woodcut illustration of golden raw honey being ladled into a carved Norse wooden bowl in a candlelit brewhouse"
            className="w-full h-full object-cover object-[68%_center] md:object-center opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1c1a17] via-[#1c1a17]/80 to-[#1c1a17]/20 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1c1a17] via-transparent to-[#1c1a17]/50 pointer-events-none" />
        </div>

        <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-10 md:px-14 lg:px-20">
          <div className="max-w-3xl">
            <FadeInUp delay={0.1}>
              <p className="font-['Oswald'] text-[#c69f69] tracking-[0.28em] text-xs sm:text-sm md:text-base font-bold mb-4 uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] flex items-center gap-3">
                <span className="w-8 h-[2px] bg-[#c69f69] inline-block" />
                THE CRAFT
              </p>
            </FadeInUp>
            <FadeInUp delay={0.2}>
              <h1 className="text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-extrabold text-[#e6dfcc] leading-[0.95] mb-6 tracking-tight drop-shadow-[0_10px_25px_rgba(0,0,0,0.95)]">
                TRADITION
                <br />
                <span className="text-[#c69f69]">POURED</span>
              </h1>
            </FadeInUp>
            <FadeInUp delay={0.3}>
              <p className="text-base sm:text-xl md:text-2xl font-['Inter'] font-semibold text-[#e6dfcc] uppercase tracking-wider max-w-xl border-l-4 border-[#c69f69] pl-5 py-2.5 bg-[#161412]/55 backdrop-blur-sm rounded-r-xl">
                Rooted in tradition.
                <br />
                Built from nature.
                <br />
                Guided by craft.
              </p>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Organic Norse Divider */}
      <NorseSectionDivider />

      {/* 2. One Foundation & Pure Ingredients */}
      <section className="relative w-full bg-[#e6dfcc] text-[#1c1a17] border-b-[6px] border-[#1c1a17] py-14 sm:py-20 lg:py-24 px-5 sm:px-10 md:px-14 lg:px-20">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="md:col-span-7">
              <FadeInUp delay={0.05}>
                <div className="rounded-2xl overflow-hidden border-2 border-[#1c1a17]/15 shadow-2xl bg-[#e6dfcc]">
                  <img
                    src={`${import.meta.env.BASE_URL}assets/craft_content1.jpg`}
                    alt="Woodcut still-life of raw honey, spring water, artisan yeast, natural nutrients, and fresh Meadowsweet"
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </FadeInUp>
            </div>

            <div className="md:col-span-5 space-y-5">
              <FadeInUp delay={0.1}>
                <p className="font-['Oswald'] text-[#8c6735] tracking-[0.25em] font-bold text-xs sm:text-sm uppercase">
                  ONE FOUNDATION
                </p>
                <h2 className="text-4xl sm:text-5xl font-bold text-[#1c1a17] leading-[0.95] mt-2">
                  HONORING
                  <br />
                  THE OLD WAYS
                </h2>
              </FadeInUp>
              <FadeInUp delay={0.2}>
                <p className="font-['Inter'] text-base sm:text-lg text-[#2c2a27] leading-relaxed">
                  Every expression begins with the same five natural elements: pure raw honey, crisp spring water, yeast, gentle nutrients, and wild Meadowsweet.
                </p>
              </FadeInUp>
              <FadeInUp delay={0.3}>
                <p className="font-['Oswald'] text-base sm:text-lg text-[#8c6735] font-bold tracking-wider uppercase leading-snug">
                  Meadowsweet is carefully infused at primary fermentation — bringing delicate floral balance and an essential connection to the earth.
                </p>
              </FadeInUp>
            </div>
          </div>

          {/* Clean Mobile-First Ingredient Breakdown */}
          <FadeInUp delay={0.15}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {foundationIngredients.map((item) => (
                <div
                  key={item.name}
                  className="bg-[#d8cfaa] border border-[#1c1a17]/15 rounded-xl p-4"
                >
                  <p className="font-['Oswald'] text-sm font-bold tracking-widest uppercase text-[#8c6735]">
                    {item.name}
                  </p>
                  <p className="font-['Inter'] text-sm text-[#2c2a27] mt-1.5 leading-snug">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* 3. Crafted With Intention */}
      <section className="relative w-full bg-[#1c1a17] text-[#e6dfcc] border-b border-[#c69f69]/20 py-14 sm:py-20 lg:py-24 px-5 sm:px-10 md:px-14 lg:px-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Artwork (Right on desktop, Top on mobile) */}
          <div className="md:col-span-7 md:order-2">
            <FadeInUp delay={0.05}>
              <div className="rounded-2xl overflow-hidden border border-[#c69f69]/30 shadow-2xl bg-[#161412]">
                <img
                  src={`${import.meta.env.BASE_URL}assets/craft_content2.jpg`}
                  alt="Woodcut illustration of a master meadmaker inspecting a fermentation vessel by candlelight"
                  className="w-full h-auto object-cover block"
                />
              </div>
            </FadeInUp>
          </div>

          {/* Copy */}
          <div className="md:col-span-5 md:order-1 space-y-5">
            <FadeInUp delay={0.1}>
              <p className="font-['Oswald'] text-[#c69f69] tracking-[0.25em] font-bold text-xs sm:text-sm uppercase">
                CRAFTED WITH INTENTION
              </p>
              <h2 className="text-4xl sm:text-5xl font-bold text-[#e6dfcc] leading-[0.95] mt-2">
                FORGED THROUGH
                <br />
                NECESSITY
              </h2>
            </FadeInUp>
            <FadeInUp delay={0.2}>
              <p className="font-['Oswald'] text-xl sm:text-2xl text-[#c69f69] uppercase tracking-wider">
                Great mead is not manufactured. It is guided.
              </p>
            </FadeInUp>
            <FadeInUp delay={0.3}>
              <p className="font-['Inter'] text-base sm:text-lg text-[#e6dfcc]/85 leading-relaxed">
                Before industrial brewing, there was patience. We do not rush fermentation or force flavor — we give every batch the quiet attention needed for honey, botanicals, and oak to harmonize naturally.
              </p>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* 4. Time Is an Ingredient & The ONM Standard */}
      <section className="relative w-full bg-[#d8cfaa] text-[#1c1a17] py-14 sm:py-20 lg:py-24 px-5 sm:px-10 md:px-14 lg:px-20">
        <div className="max-w-6xl mx-auto space-y-12">
          <FadeInUp delay={0.05}>
            <div className="rounded-2xl overflow-hidden border-2 border-[#1c1a17]/20 shadow-2xl">
              <img
                src={`${import.meta.env.BASE_URL}assets/craft_content3.jpg`}
                alt="Woodcut illustration of a hand-coopered oak mead cask resting in a candlelit stone aging cellar"
                className="w-full h-auto object-cover block"
              />
            </div>
          </FadeInUp>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Time Is an Ingredient */}
            <FadeInUp delay={0.1}>
              <div className="h-full bg-[#e6dfcc] border border-[#1c1a17]/15 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-4">
                <div>
                  <p className="font-['Oswald'] text-xs sm:text-sm tracking-[0.25em] uppercase text-[#8c6735] font-bold">
                    CELLAR CONDITIONING
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-bold text-[#1c1a17] leading-tight mt-2">
                    TIME IS AN INGREDIENT
                  </h2>
                  <p className="font-['Inter'] text-base sm:text-lg text-[#2c2a27] leading-relaxed mt-3">
                    Some things cannot be rushed. Rested in seasoned oak casks until clarity and balance arrive on their own terms, every bottle reflects the quiet discipline of the Hall.
                  </p>
                </div>
                <p className="font-['Oswald'] text-sm sm:text-base uppercase tracking-widest text-[#8c6735] font-bold pt-2">
                  The old ways still matter — because quality is remembered.
                </p>
              </div>
            </FadeInUp>

            {/* The ONM Standard */}
            <FadeInUp delay={0.2}>
              <div className="h-full bg-[#161412] text-[#e6dfcc] border-2 border-[#c69f69]/40 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div>
                  <p className="font-['Oswald'] text-xs sm:text-sm tracking-[0.25em] uppercase text-[#c69f69] font-bold">
                    OUR PROMISE
                  </p>
                  <h3 className="text-3xl sm:text-4xl font-bold text-[#e6dfcc] mt-2">
                    THE ONM STANDARD
                  </h3>
                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 font-['Oswald'] text-sm sm:text-base tracking-widest uppercase">
                    {onmStandards.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 bg-[#1c1a17] border border-[#c69f69]/25 rounded-lg px-3.5 py-2.5"
                      >
                        <span className="text-[#c69f69] text-xs">&#9670;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeInUp>
          </div>

          {/* Next-Step Narrative CTAs */}
          <div className="pt-8 border-t border-[#1c1a17]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="font-['Oswald'] text-lg sm:text-xl uppercase tracking-wider text-[#1c1a17]">
              Taste the Result of the Craft
            </p>
            <div className="flex flex-wrap gap-3 font-['Oswald'] uppercase tracking-widest text-sm">
              <Link
                to="/profiles"
                className="min-h-[48px] inline-flex items-center px-6 py-3 rounded-xl bg-[#1c1a17] text-[#e6dfcc] font-bold hover:bg-[#8c6735] transition-colors shadow-lg"
              >
                Explore the Five Profiles &rarr;
              </Link>
              <Link
                to="/announcements"
                className="min-h-[48px] inline-flex items-center px-5 py-3 rounded-xl border-2 border-[#1c1a17] text-[#1c1a17] font-bold hover:bg-[#1c1a17] hover:text-[#e6dfcc] transition-colors"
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

export default Craft;
