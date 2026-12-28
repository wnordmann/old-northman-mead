import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { flavorData, flavorOrder } from '../data/profiles';

const FadeInUp = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

const Profile = () => {
  const { flavor } = useParams();
  const data = flavorData[flavor] || flavorData['odrerir'];
  const currentKey = flavorData[flavor] ? flavor : 'odrerir';

  // Sensory State
  const [activeNote, setActiveNote] = useState(null);
  const [activePairing, setActivePairing] = useState(null);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#1c1a17]">
      
      {/* 1. Top Expression Navigation Bar */}
      <div className="sticky top-0 z-30 w-full bg-[#161412]/95 backdrop-blur-md border-b border-[#c69f69]/30 px-5 sm:px-6 pt-18 pb-4 lg:py-4 flex flex-wrap items-center justify-between gap-4 font-['Oswald']">
        
        {/* Expression Selector Tabs */}
        <div className="flex flex-wrap items-center gap-2 md:gap-4">
          <Link
            to="/profiles"
            className="text-xs text-[#c69f69] hover:text-white uppercase tracking-widest mr-2 font-semibold transition-colors"
          >
            &larr; ALL FIVE PROFILES
          </Link>
          {flavorOrder.map((key) => {
            const isSelected = key === currentKey;
            return (
              <Link
                key={key}
                to={`/profile/${key}`}
                className={`px-3 py-1.5 rounded-md text-sm uppercase tracking-wider transition-all duration-300 ${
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
        <div className="flex items-center gap-4 md:gap-6 text-xs text-[#c69f69] tracking-widest uppercase">
          <button onClick={() => scrollToSection('overview')} className="hover:text-white transition-colors cursor-pointer">Overview</button>
          <button onClick={() => scrollToSection('flavor-profile')} className="hover:text-white transition-colors cursor-pointer">Flavor Notes</button>
          <button onClick={() => scrollToSection('expressions')} className="hover:text-white transition-colors cursor-pointer">Other Expressions</button>
        </div>
      </div>

      {/* 2. Hero Expression Section */}
      <section id="overview" className="relative min-h-screen flex flex-col md:flex-row items-center justify-center border-b-[8px] border-[#c69f69]/20 overflow-hidden py-16">
        
        {/* Left Bottle Display with Aura Glow */}
        <div className="w-full md:w-1/2 flex justify-center p-8 md:p-16">
           <div className="relative">
              <motion.div 
                 initial={{ opacity: 0, scale: 0.5 }}
                 animate={{ opacity: 0.35, scale: 1.4 }}
                 transition={{ duration: 1.5 }}
                 className="absolute inset-0 rounded-full blur-3xl transform"
                 style={{ backgroundColor: data.color }}
              />
              <motion.img 
                key={data.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                src={data.bottleImg} 
                alt={data.title} 
                className="relative z-10 max-h-[75vh] object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.7)]" 
              />
           </div>
        </div>

        {/* Right Expression Details */}
        <div className="w-full md:w-1/2 max-w-2xl p-8 md:p-16">
           <FadeInUp delay={0.1}>
             <div className="flex items-center gap-3 mb-4">
               <span className="w-8 h-[2px] bg-[#c69f69]"></span>
               <h3 className="text-[#c69f69] tracking-widest text-lg font-semibold uppercase">MEAD HALL EXPRESSION</h3>
             </div>
           </FadeInUp>
           <FadeInUp delay={0.3}>
             <h1 className="text-6xl md:text-8xl font-bold text-[#e6dfcc] leading-none mb-4 uppercase">{data.title}</h1>
           </FadeInUp>
           <FadeInUp delay={0.5}>
             <h2 className="text-3xl md:text-5xl font-['Oswald'] mb-8" style={{ color: data.color }}>{data.subtitle}</h2>
           </FadeInUp>
           <FadeInUp delay={0.7}>
             <p className="font-['Inter'] text-xl md:text-2xl text-[#e6dfcc]/90 leading-relaxed mb-10">
               {data.description}
             </p>
           </FadeInUp>

           {/* Quick Stats Badges */}
           <FadeInUp delay={0.8}>
             <div className="grid grid-cols-3 gap-4 mb-10 text-center font-['Oswald']">
               <div className="bg-[#161412] p-4 rounded-xl border border-[#c69f69]/30">
                 <p className="text-xs text-[#c69f69] uppercase tracking-wider">ALC BY VOL</p>
                 <p className="text-2xl text-[#e6dfcc] font-bold mt-1">{data.abv}</p>
               </div>
               <div className="bg-[#161412] p-4 rounded-xl border border-[#c69f69]/30">
                 <p className="text-xs text-[#c69f69] uppercase tracking-wider">PROFILE</p>
                 <p className="text-xl text-[#e6dfcc] font-bold mt-1">{data.sweetness}</p>
               </div>
               <div className="bg-[#161412] p-4 rounded-xl border border-[#c69f69]/30">
                 <p className="text-xs text-[#c69f69] uppercase tracking-wider">OAK CASKS</p>
                 <p className="text-sm text-[#e6dfcc] font-bold mt-2 truncate">{data.barrel}</p>
               </div>
             </div>
           </FadeInUp>

           {/* Primary Tasting Notes CTA */}
           <FadeInUp delay={0.9}>
             <button
               onClick={() => scrollToSection('flavor-profile')}
               className="w-full bg-[#c69f69] text-[#1c1a17] px-10 py-5 font-['Oswald'] tracking-widest text-xl uppercase font-bold hover:bg-[#e6dfcc] transition-colors shadow-2xl flex items-center justify-center gap-4 rounded-xl cursor-pointer"
             >
               <span>Explore Tasting Notes &amp; Pairings</span>
               <span className="text-2xl">&darr;</span>
             </button>
           </FadeInUp>
        </div>
      </section>

      {/* 3. Flavor Notes, Sensory Meters & Pairings Section */}
      <section id="flavor-profile" className="relative min-h-[70vh] flex flex-col items-center justify-center p-8 md:p-24 bg-[#161412] border-b-[8px] border-[#1c1a17]">
         <div className="max-w-6xl w-full">
            <FadeInUp delay={0.1}>
              <div className="text-center mb-12">
                <h4 className="text-[#c69f69] tracking-widest font-semibold text-sm md:text-base uppercase mb-2">SENSORY EVALUATION</h4>
                <h2 className="text-4xl md:text-6xl font-bold text-[#e6dfcc] uppercase tracking-widest font-['Oswald']">
                  Flavor Profile & Feast Pairings
                </h2>
              </div>
            </FadeInUp>

            {/* Sensory Intensity Progress Meters */}
            <FadeInUp delay={0.2}>
              <div className="bg-[#1c1a17] p-8 rounded-2xl border border-[#c69f69]/40 mb-12 font-['Oswald']">
                <h3 className="text-xl text-[#c69f69] uppercase tracking-wider mb-6 flex items-center gap-2">
                  <span>🍷</span> Sensory Profile Metrics ({data.title})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div>
                    <div className="flex justify-between text-xs text-[#e6dfcc] uppercase mb-1">
                      <span>Honey Sweetness</span>
                      <span className="text-[#c69f69] font-bold">{data.sensory.sweetness}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-black/60 rounded-full overflow-hidden border border-[#c69f69]/30">
                      <div className="h-full bg-gradient-to-r from-[#c69f69] to-[#e6dfcc] transition-all duration-500" style={{ width: `${data.sensory.sweetness}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-[#e6dfcc] uppercase mb-1">
                      <span>Oak Cask Depth</span>
                      <span className="text-[#c69f69] font-bold">{data.sensory.oak}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-black/60 rounded-full overflow-hidden border border-[#c69f69]/30">
                      <div className="h-full bg-gradient-to-r from-[#c69f69] to-[#e6dfcc] transition-all duration-500" style={{ width: `${data.sensory.oak}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-[#e6dfcc] uppercase mb-1">
                      <span>Botanical Herb Notes</span>
                      <span className="text-[#c69f69] font-bold">{data.sensory.botanical}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-black/60 rounded-full overflow-hidden border border-[#c69f69]/30">
                      <div className="h-full bg-gradient-to-r from-[#c69f69] to-[#e6dfcc] transition-all duration-500" style={{ width: `${data.sensory.botanical}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-[#e6dfcc] uppercase mb-1">
                      <span>Spice Finish</span>
                      <span className="text-[#c69f69] font-bold">{data.sensory.spice}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-black/60 rounded-full overflow-hidden border border-[#c69f69]/30">
                      <div className="h-full bg-gradient-to-r from-[#c69f69] to-[#e6dfcc] transition-all duration-500" style={{ width: `${data.sensory.spice}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            </FadeInUp>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {/* Key Flavor Notes */}
               <FadeInUp delay={0.3}>
                 <div className="bg-[#1c1a17] p-8 rounded-2xl border border-[#c69f69]/40 h-full flex flex-col justify-between">
                   <div>
                     <h3 className="text-2xl font-['Oswald'] text-[#c69f69] uppercase tracking-wider mb-6 flex items-center gap-3">
                       <span>🌿</span> Key Tasting Notes
                     </h3>
                     <p className="text-xs text-[#e6dfcc]/70 mb-4 font-['Inter']">Click any tasting note below to explore aroma characteristics:</p>
                     <div className="flex flex-wrap gap-3">
                       {data.notes.map((note, i) => {
                         const isSelected = activeNote === note;
                         return (
                           <button
                             key={i}
                             onClick={() => setActiveNote(isSelected ? null : note)}
                             className={`px-4 py-2.5 rounded-xl text-sm font-['Oswald'] uppercase tracking-wider border transition-all ${
                               isSelected
                                 ? 'bg-[#c69f69] text-[#1c1a17] font-bold border-[#c69f69] shadow-lg scale-105'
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
                     <div className="mt-6 p-4 rounded-xl bg-[#161412] border border-[#c69f69]/50 text-xs font-['Inter'] text-[#e6dfcc] animate-fadeIn">
                       <p className="font-bold text-[#c69f69] uppercase mb-1">Aroma Profile: {activeNote}</p>
                       <p>Delivers a prominent, rich bouquet on the palate that enhances the heritage character of {data.title}.</p>
                     </div>
                   )}
                 </div>
               </FadeInUp>

               {/* Recommended Food Pairings */}
               <FadeInUp delay={0.5}>
                 <div className="bg-[#1c1a17] p-8 rounded-2xl border border-[#c69f69]/40 h-full flex flex-col justify-between">
                   <div>
                     <h3 className="text-2xl font-['Oswald'] text-[#c69f69] uppercase tracking-wider mb-6 flex items-center gap-3">
                       <span>🥩</span> Recommended Feast Pairings
                     </h3>
                     <p className="text-xs text-[#e6dfcc]/70 mb-4 font-['Inter']">Select a culinary match for feast recommendations:</p>
                     <div className="space-y-3 font-['Inter'] text-sm text-[#e6dfcc]">
                       {data.pairings.map((pairing, i) => {
                         const isSelected = activePairing === pairing;
                         return (
                           <button
                             key={i}
                             onClick={() => setActivePairing(isSelected ? null : pairing)}
                             className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between font-['Oswald'] tracking-wider uppercase ${
                               isSelected
                                 ? 'bg-[#c69f69] text-[#1c1a17] font-bold border-[#c69f69] shadow-lg'
                                 : 'bg-[#161412] text-[#e6dfcc] border-[#c69f69]/30 hover:border-[#c69f69]'
                             }`}
                           >
                             <div className="flex items-center gap-3">
                               <span className="w-2.5 h-2.5 rounded-full bg-[#c69f69]" />
                               <span>{pairing}</span>
                             </div>
                             <span className="text-xs text-[#c69f69]">{isSelected ? 'Active Match' : 'Select'}</span>
                           </button>
                         );
                       })}
                     </div>
                   </div>

                   {activePairing && (
                     <div className="mt-6 p-4 rounded-xl bg-[#161412] border border-[#c69f69]/50 text-xs font-['Inter'] text-[#e6dfcc] animate-fadeIn">
                       <p className="font-bold text-[#c69f69] uppercase mb-1">Pairing Note: {activePairing}</p>
                       <p>The natural acidity and honey body of {data.title} harmonizes exquisitely with the rich flavors of {activePairing}.</p>
                     </div>
                   )}
                 </div>
               </FadeInUp>
            </div>
         </div>
      </section>

      {/* 4. Discover Other Expressions Section */}
      <section id="expressions" className="relative min-h-[50vh] flex flex-col items-center justify-center p-16 bg-[#e6dfcc]">
         <FadeInUp delay={0.1}>
           <h2 className="text-4xl font-bold text-[#1c1a17] mb-8 uppercase tracking-widest font-['Oswald']">
             Explore Other Hall Expressions
           </h2>
         </FadeInUp>
         <FadeInUp delay={0.3}>
           <div className="flex flex-wrap justify-center gap-6">
             {flavorOrder.map((key) => {
               const isSelected = key === currentKey;
               return (
                 <Link 
                   key={key} 
                   to={`/profile/${key}`} 
                   onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                   className={`px-6 py-3 rounded-xl font-['Oswald'] text-lg uppercase tracking-widest border-2 transition-all ${
                     isSelected 
                       ? 'bg-[#1c1a17] text-[#c69f69] border-[#1c1a17]' 
                       : 'bg-transparent text-[#1c1a17] border-[#1c1a17]/40 hover:border-[#c69f69] hover:text-[#c69f69]'
                   }`}
                 >
                   {flavorData[key].title}
                 </Link>
               );
             })}
           </div>
         </FadeInUp>
      </section>

    </div>
  );
};

export default Profile;
