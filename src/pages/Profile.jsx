import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { flavorData, flavorOrder } from '../data/profiles';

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

const Profile = () => {
  const { flavor } = useParams();
  const data = flavorData[flavor] || flavorData.odrerir;
  const currentKey = flavorData[flavor] ? flavor : 'odrerir';

  // Sensory interaction state — reset automatically whenever the expression changes
  const [activeNote, setActiveNote] = useState(null);
  const [activePairing, setActivePairing] = useState(null);

  useEffect(() => {
    setActiveNote(null);
    setActivePairing(null);
  }, [currentKey]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#1c1a17]">
      {/* 1. Top Expression Navigation Bar (compact & scrollable on mobile, sticky on desktop) */}
      <div className="lg:sticky lg:top-0 z-30 w-full bg-[#161412]/95 backdrop-blur-md border-b border-[#c69f69]/30 px-4 sm:px-6 pt-18 pb-3.5 lg:py-3.5 font-['Oswald']">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          {/* Expression Selector Tabs — single horizontal strip on mobile so it never eats vertical height */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
            <Link
              to="/profiles"
              className="shrink-0 min-h-[40px] inline-flex items-center px-2.5 text-xs text-[#c69f69] hover:text-white uppercase tracking-widest font-semibold transition-colors"
            >
              &larr; All Five
            </Link>
            {flavorOrder.map((key) => {
              const isSelected = key === currentKey;
              return (
                <Link
                  key={key}
                  to={`/profile/${key}`}
                  className={`shrink-0 min-h-[40px] inline-flex items-center px-3.5 py-1.5 rounded-lg text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 ${
                    isSelected
                      ? 'bg-[#c69f69] text-[#1c1a17] font-bold shadow-lg'
                      : 'text-[#e6dfcc]/80 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {flavorData[key].title}
                </Link>
              );
            })}
          </div>

          {/* Section Quick Jump Links */}
          <div className="hidden sm:flex items-center gap-5 text-xs text-[#c69f69] tracking-widest uppercase shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('overview')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('flavor-profile')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Flavor Notes
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('expressions')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Other Expressions
            </button>
          </div>
        </div>
      </div>

      {/* 2. Hero Expression Section */}
      <section
        id="overview"
        className="relative w-full border-b-[6px] border-[#c69f69]/20 overflow-hidden py-10 sm:py-16 lg:py-20 px-5 sm:px-10 md:px-14 lg:px-20"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left Bottle Display with Subtle Aura Glow */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-xs sm:max-w-sm">
              <motion.div
                key={`glow-${data.id}`}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 0.3, scale: 1.08 }}
                transition={{ duration: 1.2 }}
                className="absolute inset-4 rounded-full blur-3xl pointer-events-none"
                style={{ backgroundColor: data.color }}
              />
              <motion.img
                key={data.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                src={data.bottleImg}
                alt={`${data.title} mead bottle`}
                className="relative z-10 w-full max-h-[62vh] sm:max-h-[70vh] object-contain rounded-2xl border border-[#c69f69]/35 shadow-[0_20px_50px_rgba(0,0,0,0.75)] bg-[#12100e]"
              />
            </div>
          </div>

          {/* Right Expression Details */}
          <div className="lg:col-span-7 space-y-5">
            <FadeInUp delay={0.05}>
              <div className="flex items-center gap-3">
                <span className="w-8 h-[2px] bg-[#c69f69]" />
                <p className="font-['Oswald'] text-[#c69f69] tracking-[0.25em] text-xs sm:text-sm font-semibold uppercase">
                  MEAD HALL EXPRESSION
                </p>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.12}>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-[#e6dfcc] leading-[0.95] uppercase">
                {data.title}
              </h1>
              <h2
                className="text-2xl sm:text-4xl font-['Oswald'] mt-2"
                style={{ color: data.color }}
              >
                {data.subtitle}
              </h2>
            </FadeInUp>

            <FadeInUp delay={0.2}>
              <p className="font-['Inter'] text-base sm:text-lg lg:text-xl text-[#e6dfcc]/90 leading-relaxed max-w-2xl">
                {data.description}
              </p>
            </FadeInUp>

            {/* Quick Stats Badges — responsive so cask text never clips on mobile */}
            <FadeInUp delay={0.28}>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-center font-['Oswald']">
                <div className="bg-[#161412] p-4 rounded-xl border border-[#c69f69]/30">
                  <p className="text-xs text-[#c69f69] uppercase tracking-wider">ALC BY VOL</p>
                  <p className="text-2xl text-[#e6dfcc] font-bold mt-1">{data.abv}</p>
                </div>
                <div className="bg-[#161412] p-4 rounded-xl border border-[#c69f69]/30">
                  <p className="text-xs text-[#c69f69] uppercase tracking-wider">PROFILE</p>
                  <p className="text-lg sm:text-xl text-[#e6dfcc] font-bold mt-1 leading-tight">
                    {data.sweetness}
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1 bg-[#161412] p-4 rounded-xl border border-[#c69f69]/30">
                  <p className="text-xs text-[#c69f69] uppercase tracking-wider">OAK CASKS</p>
                  <p className="text-base sm:text-sm text-[#e6dfcc] font-bold mt-1.5 leading-snug">
                    {data.barrel}
                  </p>
                </div>
              </div>
            </FadeInUp>

            {/* Primary Tasting Notes CTA */}
            <FadeInUp delay={0.35}>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('flavor-profile')}
                  className="w-full sm:w-auto min-h-[52px] bg-[#c69f69] text-[#1c1a17] px-8 py-3.5 font-['Oswald'] tracking-widest text-base sm:text-lg uppercase font-bold hover:bg-[#e6dfcc] transition-colors shadow-2xl inline-flex items-center justify-center gap-3 rounded-xl cursor-pointer"
                >
                  <span>Explore Tasting Notes &amp; Pairings</span>
                  <span className="text-xl">&darr;</span>
                </button>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* 3. Flavor Notes, Sensory Meters & Pairings Section */}
      <section
        id="flavor-profile"
        className="relative w-full py-14 sm:py-20 lg:py-24 px-5 sm:px-10 md:px-14 lg:px-20 bg-[#161412] border-b-[6px] border-[#1c1a17]"
      >
        <div className="max-w-6xl mx-auto">
          <FadeInUp delay={0.05}>
            <div className="text-center mb-10 sm:mb-12">
              <p className="font-['Oswald'] text-[#c69f69] tracking-[0.25em] font-semibold text-xs sm:text-sm uppercase mb-2">
                SENSORY EVALUATION
              </p>
              <h2 className="text-3xl sm:text-5xl font-bold text-[#e6dfcc] uppercase tracking-wide font-['Oswald']">
                Flavor Profile &amp; Feast Pairings
              </h2>
            </div>
          </FadeInUp>

          {/* Sensory Intensity Progress Meters */}
          <FadeInUp delay={0.12}>
            <div className="bg-[#1c1a17] p-6 sm:p-8 rounded-2xl border border-[#c69f69]/35 mb-8 sm:mb-10 font-['Oswald']">
              <h3 className="text-lg sm:text-xl text-[#c69f69] uppercase tracking-wider mb-6">
                Sensory Profile Metrics ({data.title})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                {[
                  { label: 'Honey Sweetness', value: data.sensory.sweetness },
                  { label: 'Oak Cask Depth', value: data.sensory.oak },
                  { label: 'Botanical Herb Notes', value: data.sensory.botanical },
                  { label: 'Spice Finish', value: data.sensory.spice },
                ].map((metric) => (
                  <div key={metric.label}>
                    <div className="flex justify-between text-xs text-[#e6dfcc] uppercase tracking-wider mb-1.5">
                      <span>{metric.label}</span>
                      <span className="text-[#c69f69] font-bold">{metric.value}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-black/60 rounded-full overflow-hidden border border-[#c69f69]/30">
                      <div
                        className="h-full bg-gradient-to-r from-[#c69f69] to-[#e6dfcc] transition-all duration-500"
                        style={{ width: `${metric.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeInUp>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Key Flavor Notes */}
            <FadeInUp delay={0.18}>
              <div className="bg-[#1c1a17] p-6 sm:p-8 rounded-2xl border border-[#c69f69]/35 h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-['Oswald'] text-[#c69f69] uppercase tracking-wider mb-3">
                    Key Tasting Notes
                  </h3>
                  <p className="text-sm text-[#e6dfcc]/70 mb-5 font-['Inter']">
                    Tap any tasting note to explore its aroma character:
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {data.notes.map((note) => {
                      const isSelected = activeNote === note;
                      return (
                        <button
                          key={note}
                          type="button"
                          onClick={() => setActiveNote(isSelected ? null : note)}
                          className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-['Oswald'] uppercase tracking-wider border transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#c69f69] text-[#1c1a17] font-bold border-[#c69f69] shadow-lg'
                              : 'bg-[#161412] text-[#e6dfcc] border-[#c69f69]/40 hover:border-[#c69f69] hover:text-white'
                          }`}
                        >
                          {note} {isSelected ? '✓' : ''}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {activeNote && (
                  <div className="mt-6 p-4 rounded-xl bg-[#161412] border border-[#c69f69]/50 text-sm font-['Inter'] text-[#e6dfcc]">
                    <p className="font-['Oswald'] font-bold text-[#c69f69] uppercase tracking-wider mb-1">
                      Aroma Profile: {activeNote}
                    </p>
                    <p className="leading-relaxed">
                      Delivers a prominent, layered bouquet on the palate that enhances the heritage character of {data.title}.
                    </p>
                  </div>
                )}
              </div>
            </FadeInUp>

            {/* Recommended Food Pairings */}
            <FadeInUp delay={0.24}>
              <div className="bg-[#1c1a17] p-6 sm:p-8 rounded-2xl border border-[#c69f69]/35 h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-['Oswald'] text-[#c69f69] uppercase tracking-wider mb-3">
                    Recommended Feast Pairings
                  </h3>
                  <p className="text-sm text-[#e6dfcc]/70 mb-5 font-['Inter']">
                    Select a dish for pairing notes:
                  </p>
                  <div className="space-y-3">
                    {data.pairings.map((pairing) => {
                      const isSelected = activePairing === pairing;
                      return (
                        <button
                          key={pairing}
                          type="button"
                          onClick={() => setActivePairing(isSelected ? null : pairing)}
                          className={`w-full min-h-[48px] text-left px-4 py-3 rounded-xl border transition-all flex items-center justify-between gap-3 font-['Oswald'] tracking-wider uppercase cursor-pointer ${
                            isSelected
                              ? 'bg-[#c69f69] text-[#1c1a17] font-bold border-[#c69f69] shadow-lg'
                              : 'bg-[#161412] text-[#e6dfcc] border-[#c69f69]/30 hover:border-[#c69f69]'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                                isSelected ? 'bg-[#1c1a17]' : 'bg-[#c69f69]'
                              }`}
                            />
                            <span>{pairing}</span>
                          </div>
                          <span
                            className={`text-xs shrink-0 ${
                              isSelected ? 'text-[#1c1a17]' : 'text-[#c69f69]'
                            }`}
                          >
                            {isSelected ? 'Selected' : 'View'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {activePairing && (
                  <div className="mt-6 p-4 rounded-xl bg-[#161412] border border-[#c69f69]/50 text-sm font-['Inter'] text-[#e6dfcc]">
                    <p className="font-['Oswald'] font-bold text-[#c69f69] uppercase tracking-wider mb-1">
                      Pairing Note: {activePairing}
                    </p>
                    <p className="leading-relaxed">
                      The natural honey body and balanced finish of {data.title} harmonize richly with {activePairing}.
                    </p>
                  </div>
                )}
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* 4. Discover Other Expressions Section */}
      <section
        id="expressions"
        className="relative w-full py-14 sm:py-20 px-5 sm:px-10 md:px-16 bg-[#e6dfcc] text-[#1c1a17]"
      >
        <div className="max-w-5xl mx-auto text-center">
          <FadeInUp delay={0.05}>
            <p className="font-['Oswald'] text-xs sm:text-sm tracking-[0.25em] uppercase text-[#8c6735] font-bold mb-2">
              THE MEAD HALL COLLECTION
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1c1a17] mb-8 uppercase tracking-wide font-['Oswald']">
              Explore Other Hall Expressions
            </h2>
          </FadeInUp>
          <FadeInUp delay={0.15}>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
              {flavorOrder.map((key) => {
                const isSelected = key === currentKey;
                return (
                  <Link
                    key={key}
                    to={`/profile/${key}`}
                    className={`min-h-[48px] inline-flex items-center px-5 py-2.5 rounded-xl font-['Oswald'] text-sm sm:text-base uppercase tracking-widest border-2 transition-all ${
                      isSelected
                        ? 'bg-[#1c1a17] text-[#c69f69] border-[#1c1a17] font-bold'
                        : 'bg-transparent text-[#1c1a17] border-[#1c1a17]/35 hover:border-[#8c6735] hover:text-[#8c6735]'
                    }`}
                  >
                    {flavorData[key].title}
                  </Link>
                );
              })}
            </div>
          </FadeInUp>
          <div className="mt-10 flex flex-wrap justify-center gap-4 font-['Oswald'] text-sm uppercase tracking-widest">
            <Link
              to="/profiles"
              className="min-h-[44px] inline-flex items-center px-5 py-2.5 rounded-xl bg-[#1c1a17] text-[#e6dfcc] font-bold hover:bg-[#8c6735] transition-colors"
            >
              Compare All Five Profiles &rarr;
            </Link>
            <Link
              to="/announcements"
              className="min-h-[44px] inline-flex items-center px-5 py-2.5 rounded-xl border-2 border-[#1c1a17] text-[#1c1a17] font-bold hover:bg-[#1c1a17] hover:text-[#e6dfcc] transition-colors"
            >
              Upcoming Gatherings &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Profile;
