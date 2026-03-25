import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Quote, Star, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';

const testimonials = [
  {
    name: "Michael T.",
    role: "Homeowner",
    company: "Fort Worth Resident",
    avatar: "/img/profile.png",
    rating: 5,
    text: "RJ Tree Service showed up for an estimate the same morning we reached out. The project was completed within a week! The crew did an amazing job and left no mess.",
    results: ["Same-day estimate", "1-week turnaround", "Zero mess left"]
  },
  {
    name: "Sarah Jenkins",
    role: "Property Owner",
    company: "Local Resident",
    avatar: "/img/profile.png",
    rating: 5,
    text: "They were quick to respond and very efficient. They removed three dead ash trees in under four hours, including a complete cleanup of our yard.",
    results: ["3 trees removed", "4-hour completion", "Complete cleanup"]
  },
  {
    name: "David Chen",
    role: "Homeowner",
    company: "North Texas Customer",
    avatar: "/img/profile.png",
    rating: 5,
    text: "Excellent and professional service. We are so happy with the completed work. The team was on time, did great work trimming our large oaks, and thoroughly cleaned up after.",
    results: ["Professional crew", "Oak trimming", "Thorough cleanup"]
  },
  {
    name: "Elena Rodriguez",
    role: "Property Manager",
    company: "Estate Manager",
    avatar: "/img/profile.png",
    rating: 5,
    text: "Reliable, great communication, and quality work. They provided a free estimate and executed perfectly. Our property looks so much better now.",
    results: ["Free estimate", "Great communication", "Quality execution"]
  },
];

export function PremiumTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    // Auto-advance removed as requested.
  }, []);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
    })
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.23, 0.86, 0.39, 0.96]
      }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const nextTestimonial = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="reviews" className="relative pt-24 pb-32 md:pt-32 md:pb-40 text-white overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/3 left-[10%] w-72 h-72 bg-amber/5 rounded-full blur-[120px]"
          animate={{
            x: [0, 150, 0],
            y: [0, 80, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/3 right-[10%] w-80 h-80 bg-forest/5 rounded-full blur-[120px]"
          animate={{
            x: [0, -100, 0],
            y: [0, -60, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />

        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-amber/20 rounded-full"
            style={{
              left: `${15 + (i * 10)}%`,
              top: `${25 + (i * 7)}%`,
            }}
            animate={{
              y: [0, -50, 0],
              opacity: [0.1, 0.6, 0.1],
              scale: [1, 2, 1],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          />
        ))}
      </div>

      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-4 md:px-6"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Header */}
        <motion.div className="text-center mb-12 md:mb-16" variants={fadeInUp}>
          <motion.h2
            className="text-4xl sm:text-5xl md:text-7xl font-black uppercase mb-6 tracking-tight"
            variants={fadeInUp}
          >
            <span className="text-white">Social</span>{' '}
            <span className="text-amber">Proof</span>
          </motion.h2>

          <motion.a
            href="https://www.google.com/maps/place/RJ+Tree+Service/data=!4m2!3m1!1s0x0:0x5ffc6ca99fc3f3f2?sa=X&ved=1t:2428&hl=en-US&ictx=111"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-transparent border border-white/10 cursor-pointer"
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.05)" }}
            variants={fadeInUp}
          >
            <motion.div
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Star className="h-5 w-5 text-amber fill-amber" strokeWidth={2.5} />
            </motion.div>
            <span className="text-sm font-bold text-white/90">
              5.0 / 1153 Google reviews
            </span>
          </motion.a>
        </motion.div>

        {/* Main Testimonial Display */}
        <div className="relative max-w-5xl mx-auto mb-10 md:mb-12">
          <div className="relative h-[550px] sm:h-[400px] md:h-[340px]">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.4 },
                  scale: { duration: 0.4 },
                }}
                className="absolute inset-0"
              >
                <div className="relative h-full bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-xl rounded-3xl border border-white/[0.15] p-6 sm:p-8 md:p-12 overflow-hidden group">
                  {/* Quote icon */}
                  <motion.div
                    className="absolute top-6 right-6 md:top-8 md:right-8 opacity-10"
                    animate={{ rotate: [0, 10, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    <Quote className="w-12 h-12 md:w-16 md:h-16 text-amber" />
                  </motion.div>

                  <div className="relative z-10 h-full flex flex-col md:flex-row items-center gap-6 md:gap-8">
                    {/* User Info */}
                    <div className="flex-shrink-0 text-center md:text-left">
                      <motion.div
                        className="relative mb-4"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="w-20 h-20 mx-auto md:mx-0 rounded-full overflow-hidden border-4 border-amber/30 relative bg-amber/20 flex items-center justify-center">
                          <img
                            src={testimonials[currentIndex].avatar}
                            alt={testimonials[currentIndex].name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <motion.div
                          className="absolute inset-0 border-2 border-amber/30 rounded-full"
                          animate={{
                            scale: [1, 1.4, 1],
                            opacity: [0.5, 0, 0.5]
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      </motion.div>

                      <h3 className="text-xl font-bold text-white mb-1">
                        {testimonials[currentIndex].name}
                      </h3>
                      <p className="text-amber text-sm mb-1 font-medium">
                        {testimonials[currentIndex].role}
                      </p>
                      <p className="text-white/40 text-xs mb-3">
                        {testimonials[currentIndex].company}
                      </p>

                      {/* Star Rating */}
                      <div className="flex justify-center md:justify-start gap-1">
                        {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1, duration: 0.3 }}
                          >
                            <Star className="w-4 h-4 fill-amber text-amber" />
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <motion.blockquote
                        className="text-lg md:text-xl text-white/80 leading-relaxed mb-6 font-light italic"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                      >
                        "{testimonials[currentIndex].text}"
                      </motion.blockquote>

                      {/* Results */}
                      <div className="flex flex-wrap items-stretch gap-2 md:gap-3">
                        {testimonials[currentIndex].results.map((result, i) => (
                          <motion.div
                            key={i}
                            className="flex-1 min-w-[90px] bg-white/[0.05] rounded-lg p-2 md:p-3 border border-white/[0.1] backdrop-blur-sm flex items-center justify-center text-center"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                            whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                          >
                            <span className="text-[10px] md:text-xs text-amber/80 font-bold uppercase tracking-wide leading-tight break-words">
                              {result}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-center items-center gap-6 mt-8">
            <motion.button
              onClick={prevTestimonial}
              className="p-3 rounded-full bg-white/[0.08] border border-white/[0.15] backdrop-blur-sm text-white hover:bg-white/[0.15] transition-all cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Previous testimonial"
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>

            <div className="flex gap-3">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1);
                    setCurrentIndex(index);
                  }}
                  className={`w-3 h-3 rounded-full transition-all cursor-pointer ${index === currentIndex
                    ? 'bg-amber scale-125'
                    : 'bg-white/30 hover:bg-white/50'
                    }`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <motion.button
              onClick={nextTestimonial}
              className="p-3 rounded-full bg-white/[0.08] border border-white/[0.15] backdrop-blur-sm text-white hover:bg-white/[0.15] transition-all cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Next testimonial"
            >
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
          variants={staggerContainer}
        >
          {[
            { number: "1,151+", label: "5-Star Reviews" },
            { number: "98%", label: "Satisfaction Rate" },
            { number: "35min", label: "Avg. Response" },
            { number: "99.9%", label: "Safety Record" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center group"
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                className="text-2xl md:text-4xl font-black text-amber mb-2"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
              >
                {stat.number}
              </motion.div>
              <div className="text-white/50 text-xs md:text-sm font-bold uppercase tracking-widest group-hover:text-white/80 transition-colors">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
