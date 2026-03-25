import React from 'react';
import { motion } from 'framer-motion';
import { InfiniteSlider } from './ui/infinite-slider';
import { Clock, DollarSign, ShieldCheck, Zap, ThumbsUp, MapPin } from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.23, 0.86, 0.39, 0.96] } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};

const crewImages = [
  "https://picsum.photos/seed/crew1/400/300",
  "https://picsum.photos/seed/crew2/400/300",
  "https://picsum.photos/seed/crew3/400/300",
  "https://picsum.photos/seed/crew4/400/300",
];

const clientImages = [
  "https://picsum.photos/seed/yard1/400/300",
  "https://picsum.photos/seed/yard2/400/300",
  "https://picsum.photos/seed/yard3/400/300",
  "https://picsum.photos/seed/yard4/400/300",
];

const differentiators = [
  {
    icon: Clock,
    title: "Skilled Crews",
    text: "We show up on time and get the job done right, every time.",
  },
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    text: "No hidden fees or surprise costs — ever.",
  },
  {
    icon: ShieldCheck,
    title: "Licensed & Insured",
    text: "Your property is protected and your peace of mind guaranteed.",
  },
  {
    icon: Zap,
    title: "24/7 Emergency Response",
    text: "We're ready when storms strike or trees fall.",
  },
  {
    icon: ThumbsUp,
    title: "Satisfaction Guaranteed",
    text: "We're not done until you're happy.",
  },
  {
    icon: MapPin,
    title: "Local Roots",
    text: "We live and work in the communities we serve.",
  },
];

export const AboutUs = () => {
  return (
    <section id="about" className="relative py-20 overflow-hidden">
      {/* Text content */}
      <motion.div
        className="max-w-7xl mx-auto px-4 text-center relative z-10 mb-10 shrink-0"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        <motion.p
          className="text-xs font-bold tracking-[0.25em] uppercase text-amber mb-3"
          variants={fadeInUp}
        >
          Trusted Tree Experts Serving All of North Texas
        </motion.p>
        <motion.h2
          className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-4"
          variants={fadeInUp}
        >
          <span className="text-white">Why Choose</span>{' '}
          <span className="text-amber">RJ Tree Service?</span>
        </motion.h2>
        <motion.p
          className="text-white/50 max-w-2xl mx-auto leading-relaxed"
          variants={fadeInUp}
        >
          At RJ Tree Service, we believe your property deserves expert, honest, and dependable tree care. With over 25 years of experience, we've earned a reputation for safe work, reliable service, and unmatched professionalism throughout North Texas.
        </motion.p>

        {/* Differentiators grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12 text-left"
          variants={stagger}
        >
          {differentiators.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/[0.1] rounded-2xl p-6 flex items-start gap-4 hover:border-amber/30 transition-colors duration-300"
            >
              <div className="w-10 h-10 rounded-full bg-amber/10 flex items-center justify-center shrink-0 mt-0.5">
                <item.icon className="w-5 h-5 text-amber" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm uppercase tracking-wider mb-1">{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Ticker rows */}
      <div className="space-y-4 overflow-hidden mt-12">
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-50px" }}
          className="max-w-5xl mx-auto px-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        >
          <InfiniteSlider gap={16} duration={35} durationOnHover={70} reverse>
            {crewImages.map((src, i) => (
              <div key={i} className="w-48 h-32 rounded-2xl overflow-hidden flex-shrink-0 border border-white/10 opacity-60 hover:opacity-100 transition-opacity duration-300">
                <img src={src} alt={`RJ Tree Service crew ${i + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" loading="lazy" />
              </div>
            ))}
          </InfiniteSlider>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true, margin: "-50px" }}
          className="max-w-5xl mx-auto px-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        >
          <InfiniteSlider gap={16} duration={35} durationOnHover={70}>
            {clientImages.map((src, i) => (
              <div key={i} className="w-48 h-32 rounded-2xl overflow-hidden flex-shrink-0 border border-white/10 opacity-60 hover:opacity-100 transition-opacity duration-300">
                <img src={src} alt={`Client yard ${i + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" loading="lazy" />
              </div>
            ))}
          </InfiniteSlider>
        </motion.div>
      </div>
    </section>
  );
};

