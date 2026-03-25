import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TreePine, ChevronDown } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (el) {
    const servicesIds = ['tree-trimming', 'expert-tree-removal', 'stump-grinding', 'brush-chipping', 'emergency-service'];
    const yOffset = servicesIds.includes(id) ? -90 : 0; // offset strictly for services
    const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
};

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const closeMenu = () => setOpen(false);

  const handleNav = (id: string) => {
    setOpen(false);
    setTimeout(() => {
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => scrollTo(id), 500);
      } else {
        scrollTo(id);
      }
    }, 150); // wait for menu close animation before scrolling
  };

  const handleScrollTo = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => scrollTo(id), 500);
    } else {
      scrollTo(id);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-4" role="navigation" aria-label="Main navigation">
      <div className="max-w-7xl mx-auto">
        {/* Main bar */}
        <div className="glass h-12 rounded-full flex justify-between items-center px-6">
          <a href="/" className="flex items-center gap-2 cursor-pointer" aria-label="RJ Tree Service Home">
            <img src="/img/rj_logo.png" alt="RJ Tree Service Logo" className="w-8 md:w-10 object-contain" />
            <span className="font-display font-bold text-lg tracking-tighter">Tree <span className="text-amber">Service</span></span>
          </a>

          {/* Desktop links — centered */}
          <div className="hidden md:flex items-center justify-center gap-8 text-sm font-medium text-white/70 flex-1 relative">
            <button onClick={() => handleScrollTo('about')} className="hover:text-amber transition-colors duration-200 cursor-pointer">About us</button>

            <div
              className="relative"
              onMouseEnter={() => setDesktopServicesOpen(true)}
              onMouseLeave={() => setDesktopServicesOpen(false)}
            >
              <button
                onClick={() => handleNav('services')}
                className="hover:text-amber transition-colors duration-200 cursor-pointer flex items-center gap-1 h-12"
              >
                Services
                <ChevronDown className={`w-3 h-3 transition-transform ${desktopServicesOpen ? 'rotate-180 text-amber' : ''}`} />
              </button>

              <AnimatePresence>
                {desktopServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full mt-2 left-1/2 -translate-x-1/2 w-56 rounded-[24px] overflow-hidden shadow-2xl bg-gradient-to-br from-[#1a1a14] to-[#111111] border border-white/[0.15] py-2"
                  >
                    {[
                      { id: 'tree-trimming', label: 'Tree Trimming' },
                      { id: 'expert-tree-removal', label: 'Expert Tree Removal' },
                      { id: 'stump-grinding', label: 'Stump Grinding' },
                      { id: 'brush-chipping', label: 'Brush Chipping' },
                      { id: 'emergency-service', label: '24/7 Emergency Service' },
                    ].map((svc) => (
                      <button
                        key={svc.id}
                        onClick={() => {
                          setDesktopServicesOpen(false);
                          handleScrollTo(svc.id);
                        }}
                        className="w-full px-6 py-2.5 transition-colors duration-200 text-white/70 hover:text-amber flex items-center justify-center cursor-pointer"
                      >
                        <span className="text-sm font-medium">{svc.label}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button onClick={() => handleScrollTo('estimator')} className="hover:text-amber transition-colors duration-200 cursor-pointer">Get a Free Quote</button>
            <button onClick={() => handleScrollTo('reviews')} className="hover:text-amber transition-colors duration-200 cursor-pointer">Social proof</button>
            <button onClick={() => handleScrollTo('faq')} className="hover:text-amber transition-colors duration-200 cursor-pointer">FAQ</button>
            <button onClick={() => handleScrollTo('contact')} className="hover:text-amber transition-colors duration-200 cursor-pointer">Contact us</button>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => handleScrollTo('estimator')}
              className="hidden sm:block bg-amber text-charcoal px-5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all duration-200 cursor-pointer"
            >
              Get Estimate
            </button>

            {/* Mobile hamburger */}
            <button
              className="md:hidden group w-9 h-9 rounded-lg border border-white/20 bg-white/5 flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors duration-200"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <svg
                className="pointer-events-none"
                width={16}
                height={16}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 12L20 12"
                  className="origin-center -translate-y-[7px] transition-all duration-300 [transition-timing-function:cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-x-0 group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[315deg]"
                />
                <path
                  d="M4 12H20"
                  className="origin-center transition-all duration-300 [transition-timing-function:cubic-bezier(.5,.85,.25,1.8)] group-aria-expanded:rotate-45"
                />
                <path
                  d="M4 12H20"
                  className="origin-center translate-y-[7px] transition-all duration-300 [transition-timing-function:cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[135deg]"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {open && (
            <>
              {/* Overlay for clicking outside */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeMenu}
                className="fixed inset-0 z-40 md:hidden"
              />

              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                style={{ transformOrigin: "top center" }}
                className="md:hidden mt-[3px] relative z-50 pointer-events-auto"
              >
                <div className="glass rounded-[24px] px-6 py-4 flex flex-col gap-3 overflow-y-auto max-h-[80vh] custom-scrollbar">
                  <button onClick={() => handleNav('about')} className="text-sm font-medium text-white/70 hover:text-amber transition-colors duration-200 cursor-pointer py-1 text-center w-full">About us</button>

                  <div className="flex flex-col w-full">
                    <button
                      onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                      className="text-sm font-medium text-white/70 hover:text-amber transition-colors duration-200 cursor-pointer py-2 text-center w-full flex items-center justify-center gap-1"
                    >
                      Services
                      <motion.div animate={{ rotate: mobileServicesOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
                        <ChevronDown className={`w-3 h-3 transition-colors ${mobileServicesOpen ? 'text-amber' : ''}`} />
                      </motion.div>
                    </button>

                    <AnimatePresence>
                      {mobileServicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                          className="w-full overflow-hidden flex flex-col mt-2"
                        >
                          {[
                            { id: 'tree-trimming', label: 'Tree Trimming' },
                            { id: 'expert-tree-removal', label: 'Expert Tree Removal' },
                            { id: 'stump-grinding', label: 'Stump Grinding' },
                            { id: 'brush-chipping', label: 'Brush Chipping' },
                            { id: 'emergency-service', label: '24/7 Emergency Service' },
                          ].map((svc, i, arr) => (
                            <button
                              key={svc.id}
                              onClick={() => {
                                setMobileServicesOpen(false);
                                handleNav(svc.id);
                              }}
                              className="w-full py-2 transition-colors duration-200 text-white/70 hover:text-amber cursor-pointer text-center"
                            >
                              <span className="text-sm font-medium">{svc.label}</span>
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <button onClick={() => handleNav('estimator')} className="text-sm font-medium text-white/70 hover:text-amber transition-colors duration-200 cursor-pointer py-1 text-center w-full">Get a Free Quote</button>
                  <button onClick={() => handleNav('reviews')} className="text-sm font-medium text-white/70 hover:text-amber transition-colors duration-200 cursor-pointer py-1 text-center w-full">Social proof</button>
                  <button onClick={() => handleNav('faq')} className="text-sm font-medium text-white/70 hover:text-amber transition-colors duration-200 cursor-pointer py-1 text-center w-full">FAQ</button>
                  <button onClick={() => handleNav('contact')} className="text-sm font-medium text-white/70 hover:text-amber transition-colors duration-200 cursor-pointer py-1 text-center w-full">Contact us</button>

                  <button
                    onClick={() => handleNav('estimator')}
                    className="sm:hidden mt-3 bg-amber text-charcoal px-5 py-3 flex items-center justify-center w-full rounded-full text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all duration-200 cursor-pointer"
                  >
                    Get Estimate
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};
