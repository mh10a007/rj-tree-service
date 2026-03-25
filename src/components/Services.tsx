import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, MoveHorizontal, ShieldCheck, Home, Sprout, Star, AlertTriangle, Lock, Layout, Palette, Footprints, Flower2, TrendingUp, Zap, Leaf, Eye, Recycle, Clock, Hammer, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ServiceFeatures } from './ServiceFeatures';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.23, 0.86, 0.39, 0.96] } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

export const servicesData = [
  {
    slug: "tree-trimming",
    title: "Tree Trimming",
    carouselTitle: "Our Approach to Tree Trimming",
    description: "Expert tree trimming to improve health, balance growth, and enhance your property's appearance.",
    highlights: ["25+ years experience", "Safety focused", "Improves Curb Appeal"],
    image: "https://images.unsplash.com/photo-1598902108854-d6f02e9f3e95?w=800&h=600&fit=crop",
    before: "https://picsum.photos/seed/before1/800/600",
    after: "https://picsum.photos/seed/after1/800/600",
    fullDescription: (
      <div className="space-y-6">
        <p className="font-bold text-xl text-amber">TREE TRIMMING DONE RIGHT – HEALTHY TREES, SAFER HOMES</p>
        <p>At RJ Tree Service, we bring over 25 years of hands-on experience trimming trees across North Texas. Our skilled team uses precise, professional techniques to improve tree health, balance growth, and enhance the appearance of your property.</p>

        <h4 className="text-amber font-bold text-lg mt-8">Why Tree Trimming Matters:</h4>
        <ServiceFeatures features={[
          {
            icon: ShieldCheck,
            title: "Removes hazardous branches",
            description: "Prevents safety risks before they become costly problems."
          },
          {
            icon: Home,
            title: "Protects your property",
            description: "Reduces the chance of damage to roofs, fences, or powerlines."
          },
          {
            icon: Sprout,
            title: "Encourages growth",
            description: "Promotes healthy development and extends your tree’s lifespan."
          },
          {
            icon: Star,
            title: "Curb Appeal",
            description: "A clean, well-maintained tree line adds beauty and peace of mind."
          }
        ]} />
      </div>
    ),
    processImages: [
      {
        src: "https://images.unsplash.com/photo-1598902108854-d6f02e9f3e95?w=800&h=500&fit=crop",
        title: "Assessment and Consultation",
        text: "Before beginning any tree trimming project, our certified arborists conduct a thorough assessment of your trees. We take into account factors such as tree species, growth patterns, health condition, and your landscaping goals. Based on this assessment, we provide personalized recommendations and a detailed consultation to ensure we meet your expectations."
      },
      {
        src: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&h=500&fit=crop",
        title: "Precision Trimming Techniques",
        text: "Using industry-leading tools and techniques, our skilled technicians perform precise tree trimming to remove dead, diseased, or overgrown branches. We focus on enhancing tree structure, promoting healthy growth, and reducing the risk of damage during storms or high winds."
      },
      {
        src: "https://images.unsplash.com/photo-1516214104703-d870798883c5?w=800&h=500&fit=crop",
        title: "Safety First",
        text: "Safety is our top priority at RJ Tree Service. Our team adheres to strict safety protocols and utilizes proper safety equipment to protect both our crew and your property during tree trimming operations. We ensure minimal disruption to your surroundings while maintaining a safe work environment."
      },
      {
        src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=500&fit=crop",
        title: "Clean-Up and Debris Removal",
        text: "Once tree trimming is complete, we meticulously clean up the work area, removing all debris and branches. Our goal is to leave your property looking pristine and refreshed, with no trace of our presence except for beautifully trimmed trees."
      },
    ],
  },
  {
    slug: "expert-tree-removal",
    title: "Expert Tree Removal",
    carouselTitle: "Our Approach to Full Tree Removal",
    description: "Safe, precise, and hassle-free tree removal for residential and commercial properties.",
    highlights: ["Eliminates hazards", "Protects property", "Improves Land Use"],
    image: "https://images.unsplash.com/photo-1527482797697-8795b05a13fe?w=800&h=600&fit=crop",
    before: "https://picsum.photos/seed/before2/800/600",
    after: "https://picsum.photos/seed/after2/800/600",
    fullDescription: (
      <div className="space-y-6">
        <p className="font-bold text-xl text-amber">EXPERT TREE REMOVAL – SAFE, PRECISE, & HASSLE FREE</p>
        <p>At RJ Tree Service, we specialize in professional tree removal for residential and commercial properties across North Texas. Whether it’s a storm-damaged tree, one that’s grown too close to your home, or you’re clearing space for a new project—we’ve got you covered.</p>
        <p>With 25+ years of experience, our trained crews handle every job with care, precision, and safety as a top priority.</p>

        <h4 className="text-amber font-bold text-lg mt-8">Why Tree Removal Matters:</h4>
        <ServiceFeatures features={[
          {
            icon: AlertTriangle,
            title: "Eliminates Safety Hazards",
            description: "Dead, diseased, or unstable trees can fall without warning. We remove them before they pose a threat to your home, powerlines, or people."
          },
          {
            icon: Lock,
            title: "Protects Property",
            description: "Proactive removal helps avoid costly damage to roofs, fences, plumbing, and underground lines."
          },
          {
            icon: Layout,
            title: "Improves Land Use",
            description: "Clearing trees opens space for landscaping, outdoor living areas, new construction, or better yard design."
          }
        ]} />
      </div>
    ),
    processImages: [
      {
        src: "https://images.unsplash.com/photo-1527482797697-8795b05a13fe?w=800&h=500&fit=crop",
        title: "Thorough Assessment",
        text: "Before initiating any tree removal project, our certified arborists conduct a comprehensive assessment of the tree and its surroundings. We consider factors such as tree species, size, health condition, proximity to structures, and potential hazards. Based on this assessment, we develop a customized removal plan to ensure a safe and efficient process."
      },
      {
        src: "https://images.unsplash.com/photo-1509803874385-db7c23652552?w=800&h=500&fit=crop",
        title: "Precision Cutting Techniques",
        text: "Using state-of-the-art equipment and industry-leading techniques, our skilled technicians carefully dismantle the tree in sections, starting from the top and working our way down. This method allows us to control the direction of the tree's fall and minimize the risk of damage to nearby structures or landscaping."
      },
      {
        src: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&h=500&fit=crop",
        title: "Safe Disposal",
        text: "Once the tree is safely removed, we ensure proper disposal of all debris and branches, leaving your property clean and free of any hazards. We can also provide stump grinding services upon request to complete the removal process and restore your landscape to its original condition."
      },
      {
        src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=500&fit=crop",
        title: "Emergency Tree Removal",
        text: "In cases of storm damage or hazardous situations, our team is available 24/7 to respond promptly to emergency tree removal needs. We prioritize safety and efficiency to mitigate further risks and protect your property."
      },
    ],
  },
  {
    slug: "stump-grinding",
    title: "Stump Grinding",
    carouselTitle: "Our Approach to Stump Grinding",
    description: "Expert stump grinding services providing clean, safe, and seamless landscapes.",
    highlights: ["Below-grade grinding", "Eliminates hazards", "Promotes Healthy Growth"],
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=600&fit=crop",
    before: "https://picsum.photos/seed/before3/800/600",
    after: "https://picsum.photos/seed/after3/800/600",
    fullDescription: (
      <div className="space-y-6">
        <p className="font-bold text-xl text-amber">STUMP GRINDING SERVICES – CLEAN, SAFE, & SEAMLESS</p>
        <p>At RJ Tree Service, we offer expert stump grinding services for residential and commercial properties across North Texas. Whether you're removing a single stump or clearing a large area, our team provides fast, efficient service that leaves your yard clean, safe, and ready to enjoy.</p>
        <p>With over 25 years of experience, we use professional-grade equipment to grind stumps below ground level—eliminating eyesores, safety hazards, and future growth problems.</p>

        <h4 className="text-amber font-bold text-lg mt-8">Benefits of Stump Grinding:</h4>
        <ServiceFeatures features={[
          {
            icon: Palette,
            title: "Improves Curb Appeal",
            description: "Removing unsightly stumps creates a clean, polished landscape and boosts your property's appearance."
          },
          {
            icon: Footprints,
            title: "Eliminates Tripping Hazards",
            description: "Protects your family, guests, and lawn equipment from unexpected accidents."
          },
          {
            icon: Flower2,
            title: "Promotes Healthy Growth",
            description: "Opens up space for new plants, grass, or trees—perfect for future landscaping projects."
          },
          {
            icon: TrendingUp,
            title: "Preserves Property Value",
            description: "A well-maintained yard free of stumps can raise property value and attract buyers or tenants."
          }
        ]} />
      </div>
    ),
    processImages: [
      {
        src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=500&fit=crop",
        title: "Assessment and Planning",
        text: "Before beginning any stump grinding project, our team conducts a thorough assessment of the stump and its surroundings. We consider factors such as stump size, location, and accessibility to develop a customized removal plan tailored to your specific needs."
      },
      {
        src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=500&fit=crop",
        title: "State-of-the-Art Equipment",
        text: "Using advanced stump grinding equipment, we effectively grind stumps below ground level, eliminating unsightly remnants and preventing regrowth. Our machinery is powerful and precise, allowing us to tackle stumps of all sizes with minimal disruption to your property."
      },
      {
        src: "https://images.unsplash.com/photo-1501004318855-fce734db73ab?w=800&h=500&fit=crop",
        title: "Safe and Environmentally Friendly Practices",
        text: "We prioritize safety and environmental sustainability in our stump grinding operations. Our trained technicians follow strict safety protocols to ensure a risk-free process, and we utilize eco-friendly practices to minimize our impact on the surrounding landscape."
      },
      {
        src: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=800&h=500&fit=crop",
        title: "Clean-Up and Restoration",
        text: "Once stump grinding is complete, we meticulously clean up the work area, removing all debris and wood chips. We can also assist with stump removal debris disposal or provide mulch for landscaping purposes, leaving your property looking clean and rejuvenated."
      },
    ],
  },
  {
    slug: "brush-chipping",
    title: "Brush Chipping",
    carouselTitle: "Our Approach to Brush Chipping Service",
    description: "Professional brush chipping services to keep your properties clean, safe, and eco-friendly.",
    highlights: ["Clears Clutter Fast", "Eco-Friendly Solution", "Improves Safety"],
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=600&fit=crop",
    before: "https://picsum.photos/seed/before4/800/600",
    after: "https://picsum.photos/seed/after4/800/600",
    fullDescription: (
      <div className="space-y-6">
        <p className="font-bold text-xl text-amber">BRUSH CHIPPING SERVICES– CLEAN UP WITH A PURPOSE</p>
        <p>At RJ Tree Service, we offer professional brush chipping services to help homeowners and businesses across North Texas keep their properties clean, safe, and eco-friendly.</p>
        <p>With over 25 years of experience, our team uses high-powered equipment to efficiently reduce branches and brush into wood chips—perfect for mulch, compost, or removal. Whether you’re clearing out after a storm or tackling a big landscaping project, we make cleanup simple and sustainable.</p>

        <h4 className="text-amber font-bold text-lg mt-8">Why Brush Chipping Matters:</h4>
        <ServiceFeatures features={[
          {
            icon: Zap,
            title: "Clears Clutter Fast",
            description: "Quickly removes piles of limbs, branches, and brush from your yard or worksite."
          },
          {
            icon: Leaf,
            title: "Eco-Friendly Solution",
            description: "Turns organic waste into reusable mulch or compost—great for gardens and landscaping."
          },
          {
            icon: Eye,
            title: "Improves Safety",
            description: "Helps eliminate tripping hazards and gives your property a polished, well-maintained look."
          },
          {
            icon: Recycle,
            title: "Sustainable Practices",
            description: "Reduces landfill waste and promotes healthier outdoor environments."
          }
        ]} />
      </div>
    ),
    processImages: [
      {
        src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=500&fit=crop",
        title: "Assessment and Planning",
        text: "Before starting any brush chipping project, our team conducts a thorough assessment of the site to determine the best approach for removal. We consider factors such as the type and volume of brush, accessibility, and any specific requirements you may have. Based on this assessment, we develop a customized plan to ensure efficient and effective removal of brush and debris."
      },
      {
        src: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=800&h=500&fit=crop",
        title: "State-of-the-Art Equipment",
        text: "Equipped with advanced brush chippers, our experienced technicians can quickly and safely process large volumes of brush and debris. Our machinery is designed to handle various types of brush, including branches, limbs, shrubs, and small trees, turning them into manageable wood chips for easy disposal or reuse."
      },
      {
        src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=500&fit=crop",
        title: "Environmentally Friendly Practices",
        text: "At RJ Tree Service, we prioritize sustainability in our brush chipping operations. Our chipping process produces wood chips that can be used for mulching or landscaping, providing a natural and eco-friendly solution for managing organic waste. We also ensure proper disposal of any non-recyclable materials, minimizing our environmental impact."
      },
      {
        src: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=800&h=500&fit=crop",
        title: "Clean-Up and Restoration",
        text: "After chipping is complete, we thoroughly clean up the work area, removing all debris and wood chips. We can also assist with brush pile removal or provide mulch for landscaping purposes, leaving your property looking clean and well-maintained."
      },
    ],
  },
  {
    slug: "emergency-service",
    title: "24/7 Emergency Service",
    carouselTitle: "Our Approaches to Emergency Situations",
    description: "Fast, reliable 24-hour emergency tree services to restore safety and peace of mind.",
    highlights: ["Rapid Response", "Complete Emergency", "Experienced & Equipped"],
    image: "https://images.unsplash.com/photo-1527482797697-8795b05a13fe?w=800&h=600&fit=crop",
    before: "https://picsum.photos/seed/before5/800/600",
    after: "https://picsum.photos/seed/after5/800/600",
    fullDescription: (
      <div className="space-y-6">
        <p className="font-bold text-xl text-amber">24/7 EMERGENCY TREE SERVICES – WE'RE HERE WHEN YOU NEED US MOST</p>
        <p>At RJ Tree Service, we know that tree emergencies can happen without warning—day or night. Whether it’s a fallen tree blocking your driveway or a hazardous limb threatening your home, our team is ready to respond.</p>
        <p>We provide fast, reliable 24-hour emergency tree services across North Texas, helping homeowners and businesses restore safety and peace of mind after storms, high winds, or sudden tree damage.</p>

        <h4 className="text-amber font-bold text-lg mt-8">Why Call Us for Emergency Tree Work?</h4>
        <ServiceFeatures features={[
          {
            icon: Clock,
            title: "Rapid Response Times",
            description: "Our crews are available around the clock, 7 days a week."
          },
          {
            icon: Hammer,
            title: "Complete Emergency Services",
            description: "From tree removal and limb clearing to storm cleanup, we handle it all—safely and efficiently."
          },
          {
            icon: Wrench,
            title: "Experienced & Equipped",
            description: "With over 25 years of experience and professional equipment, we’re ready for any urgent tree situation."
          },
          {
            icon: CheckCircle2,
            title: "Licensed & Insured",
            description: "You can rely on us to protect your property and get the job done right."
          }
        ]} />
      </div>
    ),
    processImages: [
      {
        src: "https://images.unsplash.com/photo-1527482797697-8795b05a13fe?w=800&h=500&fit=crop",
        title: "Extreme Situations",
        text: "For extreme emergencies such as fallen trees blocking roads, endangering structures, or posing immediate safety risks, our team responds with urgency and prioritizes rapid intervention to mitigate hazards and restore safety to the affected area."
      },
      {
        src: "https://images.unsplash.com/photo-1509803874385-db7c23652552?w=800&h=500&fit=crop",
        title: "Non-Extreme Situations",
        text: "In non-extreme emergency situations such as minor storm damage or hazardous limbs, we still provide prompt assistance and thorough assessment to address the issue efficiently and prevent further damage or risks to your property."
      },
    ],
  },
];

const ComparisonSlider = ({ before, after }: { before: string; after: string }) => {
  const [sliderPos, setSliderPos] = useState(50);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const pos = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(0, Math.min(100, pos)));
  };

  return (
    <div
      className="relative w-full aspect-video rounded-2xl overflow-hidden cursor-ew-resize select-none"
      onMouseMove={handleMove}
      onTouchMove={handleMove}
    >
      <img src={after} alt="After" className="absolute inset-0 w-full h-full object-cover" referrerPolicy="no-referrer" loading="lazy" />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${sliderPos}%` }}>
        <img src={before} alt="Before" className="absolute inset-0 w-full h-full object-cover" style={{ minWidth: `${100 / (sliderPos / 100)}%` }} referrerPolicy="no-referrer" loading="lazy" />
      </div>
      <div className="absolute top-0 bottom-0" style={{ left: `${sliderPos}%` }}>
        <div className="absolute top-0 bottom-0 w-0.5 bg-amber -translate-x-1/2" />
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-amber flex items-center justify-center shadow-lg shadow-amber/30">
          <MoveHorizontal className="w-5 h-5 text-charcoal" />
        </div>
      </div>
      <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest">Before</div>
      <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest">After</div>
    </div>
  );
};

export const Services = () => {
  return (
    <section id="services" className="py-24 px-4 max-w-7xl mx-auto space-y-12">
      <motion.div
        className="text-center space-y-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={stagger}
      >
        <motion.h2
          className="text-4xl md:text-6xl font-black uppercase tracking-tight"
          variants={fadeInUp}
        >
          <span className="text-white">Our</span>{' '}
          <span className="text-amber">Services</span>
        </motion.h2>
        <motion.p className="text-sm md:text-base tracking-[0.2em] font-bold text-white/50 uppercase" variants={fadeInUp}>
          Proven results across every vertical of arboreal management.
        </motion.p>
      </motion.div>

      <div className="space-y-6">
        {servicesData.map((service, i) => (
          <motion.div
            key={i}
            id={service.slug}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.23, 0.86, 0.39, 0.96] }}
            className="relative bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-xl rounded-3xl border border-white/[0.15] p-6 md:p-10 flex flex-col md:flex-row gap-10 items-center"
          >
            <div className="flex-1 space-y-6">
              <div className="space-y-2">
                <h3 className="text-3xl font-bold uppercase tracking-tight">{service.title}</h3>
                <p className="text-white/60 leading-relaxed">{service.description}</p>
              </div>

              {/* Highlights */}
              <div className="flex flex-wrap gap-2">
                {service.highlights.map((h, j) => (
                  <div key={j} className="flex items-center gap-1.5 bg-white/[0.05] border border-white/[0.1] rounded-full px-3 py-1">
                    <CheckCircle2 className="w-3 h-3 text-amber" aria-hidden="true" />
                    <span className="text-[11px] font-medium text-white/70">{h}</span>
                  </div>
                ))}
              </div>

              <Link
                to={`/services/${service.slug}`}
                className="text-amber font-bold uppercase text-sm tracking-widest flex items-center gap-2 group cursor-pointer hover:text-white transition-colors duration-200"
              >
                View Service Details
                <div className="w-8 h-[1px] bg-amber group-hover:w-12 transition-all duration-200" aria-hidden="true" />
              </Link>
            </div>

            <div className="w-full md:w-1/2">
              <ComparisonSlider before={service.before} after={service.after} />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
