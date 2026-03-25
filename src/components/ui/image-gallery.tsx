import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { AspectRatio } from './aspect-ratio';
import { X, ZoomIn, ZoomOut, ChevronLeft, ChevronRight } from 'lucide-react';

const GALLERY_IMAGES = [
  { src: 'https://picsum.photos/seed/treework1/900/600', ratio: 3 / 2, alt: 'Tree service work' },
  { src: 'https://picsum.photos/seed/treework2/600/900', ratio: 2 / 3, alt: 'Tree removal job' },
  { src: 'https://picsum.photos/seed/treework3/900/600', ratio: 3 / 2, alt: 'Crew trimming trees' },
  { src: 'https://picsum.photos/seed/treework4/600/900', ratio: 2 / 3, alt: 'Stump grinding' },
  { src: 'https://picsum.photos/seed/treework5/900/600', ratio: 3 / 2, alt: 'Before tree removal' },
  { src: 'https://picsum.photos/seed/treework6/600/900', ratio: 2 / 3, alt: 'After cleanup' },
];

// ─── Animated tile ──────────────────────────────────────────────────────────
interface TileProps { src: string; alt: string; ratio: number; onClick: () => void; }

const ImageTile: React.FC<TileProps> = ({ src, alt, ratio, onClick }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [loaded, setLoaded] = useState(false);
  return (
    <AspectRatio
      ref={ref}
      ratio={ratio}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 cursor-zoom-in group"
      onClick={onClick}
    >
      <img
        src={src} alt={alt} loading="lazy"
        onLoad={() => setLoaded(true)}
        draggable={false}
        className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-in-out
          group-hover:scale-105 select-none
          ${isInView && loaded ? 'opacity-100' : 'opacity-0'}`}
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300 flex items-center justify-center">
        <ZoomIn className="text-white opacity-0 group-hover:opacity-100 w-8 h-8 transition-opacity duration-300 drop-shadow-lg" />
      </div>
    </AspectRatio>
  );
};

// ─── Lightbox ───────────────────────────────────────────────────────────────
interface LightboxProps {
  images: typeof GALLERY_IMAGES;
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const MIN_SCALE = 1;
const MAX_SCALE = 4;

const Lightbox: React.FC<LightboxProps> = ({ images, index, onClose, onPrev, onNext }) => {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragOrigin = useRef({ x: 0, y: 0, ox: 0, oy: 0 });
  const pinchRef = useRef<number | null>(null);
  const touchDragRef = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  // ── Native non-passive touch listeners ─────────────────────────────────
  // React registers touch handlers as passive, preventing preventDefault.
  // We attach them directly with { passive: false } to allow it.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        touchDragRef.current = null;
        pinchRef.current = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY,
        );
      } else if (e.touches.length === 1) {
        // Use functional update to read current scale without stale closure
        touchDragRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
          ox: 0, // will be filled from ref below
          oy: 0,
        };
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2 && pinchRef.current !== null) {
        e.preventDefault();
        const dist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY,
        );
        const ratio = dist / pinchRef.current;
        setScale(s => {
          const next = Math.min(Math.max(s * ratio, MIN_SCALE), MAX_SCALE);
          if (next <= 1) setOffset({ x: 0, y: 0 });
          return next;
        });
        pinchRef.current = dist;
      } else if (e.touches.length === 1 && touchDragRef.current) {
        e.preventDefault();
        const dx = e.touches[0].clientX - touchDragRef.current.x;
        const dy = e.touches[0].clientY - touchDragRef.current.y;
        setOffset(prev => {
          // On first move frame, seed the origin offset from current state
          if (touchDragRef.current!.ox === 0 && touchDragRef.current!.oy === 0 && (dx !== 0 || dy !== 0)) {
            touchDragRef.current!.ox = prev.x;
            touchDragRef.current!.oy = prev.y;
          }
          return { x: touchDragRef.current!.ox + dx, y: touchDragRef.current!.oy + dy };
        });
      }
    };

    const handleTouchEnd = () => {
      pinchRef.current = null;
      touchDragRef.current = null;
    };

    el.addEventListener('touchstart', handleTouchStart, { passive: false });
    el.addEventListener('touchmove', handleTouchMove, { passive: false });
    el.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      el.removeEventListener('touchstart', handleTouchStart);
      el.removeEventListener('touchmove', handleTouchMove);
      el.removeEventListener('touchend', handleTouchEnd);
    };
    // Re-attach whenever the lightbox remounts (index change)
  }, [index]);

  const img = images[index];

  // Reset on image change or close
  const reset = useCallback(() => { setScale(1); setOffset({ x: 0, y: 0 }); }, []);
  useEffect(() => { reset(); }, [index, reset]);

  // Keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && !isDragging) onNext();
      if (e.key === 'ArrowLeft' && !isDragging) onPrev();
      if (e.key === '+') setScale(s => Math.min(s + 0.5, MAX_SCALE));
      if (e.key === '-') setScale(s => Math.max(s - 0.5, MIN_SCALE));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onNext, onPrev, isDragging]);

  // ── Mouse drag ──────────────────────────────────────────────────────────
  const onMouseDown = (e: React.MouseEvent) => {
    if (scale <= 1) return;
    e.preventDefault();
    setIsDragging(true);
    dragOrigin.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y };
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setOffset({
      x: dragOrigin.current.ox + (e.clientX - dragOrigin.current.x),
      y: dragOrigin.current.oy + (e.clientY - dragOrigin.current.y),
    });
  };

  const stopDrag = () => setIsDragging(false);

  // ── Touch pinch-to-zoom ─────────────────────────────────────────────────
  // Handled via native listeners above (non-passive) — no React props needed.

  // ── Zoom helpers ─────────────────────────────────────────────────────────
  const zoomIn = () => setScale(s => Math.min(s + 0.75, MAX_SCALE));
  const zoomOut = () => {
    setScale(s => {
      const next = Math.max(s - 0.75, MIN_SCALE);
      if (next <= 1) setOffset({ x: 0, y: 0 });
      return next;
    });
  };

  const handleNavPrev = () => { reset(); onPrev(); };
  const handleNavNext = () => { reset(); onNext(); };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/92 backdrop-blur-md"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Top controls */}
      <div className="absolute top-4 right-4 flex gap-2 z-20" onClick={e => e.stopPropagation()}>
        <button onClick={zoomOut} disabled={scale <= MIN_SCALE}
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default">
          <ZoomOut className="w-5 h-5 text-white" />
        </button>
        <button onClick={zoomIn} disabled={scale >= MAX_SCALE}
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-default">
          <ZoomIn className="w-5 h-5 text-white" />
        </button>
        <button onClick={onClose}
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-red-500/70 border border-white/20 flex items-center justify-center transition-colors">
          <X className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Nav arrows */}
      <button onClick={e => { e.stopPropagation(); handleNavPrev(); }}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 flex items-center justify-center transition-colors">
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button onClick={e => { e.stopPropagation(); handleNavNext(); }}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 flex items-center justify-center transition-colors">
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Image stage — no overflow, no scrollbars */}
      <motion.div
        key={index}
        ref={stageRef}
        initial={{ opacity: 0, scale: 0.93 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22 }}
        className="relative flex items-center justify-center select-none"
        style={{
          width: '100vw',
          height: '100dvh',
          cursor: scale > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default',
          overflow: 'hidden',
        }}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        onClick={e => e.stopPropagation()}
      >
        <img
          src={img.src}
          alt={img.alt}
          draggable={false}
          style={{
            maxWidth: '90vw',
            maxHeight: '85dvh',
            objectFit: 'contain',
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
            transformOrigin: 'center center',
            transition: isDragging ? 'none' : 'transform 0.25s ease',
            userSelect: 'none',
            WebkitUserSelect: 'none',
            pointerEvents: 'none',
          }}
        />
      </motion.div>

      {/* Counter + zoom hint */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 pointer-events-none">
        <span className="text-white/50 text-[11px] font-bold uppercase tracking-widest">
          {index + 1} / {images.length}
        </span>
        {scale > 1 && (
          <span className="text-white/80 text-[10px] font-medium uppercase tracking-widest">
            {Math.round(scale * 100)}% — drag to pan
          </span>
        )}
      </div>
    </motion.div>
  );
};

// ─── Main Gallery ────────────────────────────────────────────────────────────
export function ImageGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openAt = (i: number) => setLightboxIndex(i);
  const close = () => setLightboxIndex(null);
  const prev = () => setLightboxIndex(i => (i! - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
  const next = () => setLightboxIndex(i => (i! + 1) % GALLERY_IMAGES.length);

  // Split into 3 columns
  const cols: (typeof GALLERY_IMAGES)[] = [[], [], []];
  GALLERY_IMAGES.forEach((img, i) => cols[i % 3].push(img));

  return (
    <>
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cols.map((col, colIdx) => (
          <div key={colIdx} className="flex flex-col gap-4">
            {col.map((img) => {
              const globalIdx = GALLERY_IMAGES.indexOf(img);
              return (
                <ImageTile
                  key={globalIdx}
                  src={img.src}
                  alt={img.alt}
                  ratio={img.ratio}
                  onClick={() => openAt(globalIdx)}
                />
              );
            })}
          </div>
        ))}
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            images={GALLERY_IMAGES}
            index={lightboxIndex}
            onClose={close}
            onPrev={prev}
            onNext={next}
          />
        )}
      </AnimatePresence>
    </>
  );
}
