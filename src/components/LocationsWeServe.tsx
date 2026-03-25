import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const servedLocations = [
  { lat: 32.7555, lng: -97.3308, label: "Fort Worth" },
  { lat: 32.8343, lng: -97.2270, label: "North Richland Hills" },
  { lat: 32.8596, lng: -97.3653, label: "Saginaw" },
  { lat: 32.6974, lng: -97.6014, label: "Aledo" },
  { lat: 32.7593, lng: -97.7972, label: "Weatherford" },
  { lat: 32.8951, lng: -97.5458, label: "Azle" },
  { lat: 32.9693, lng: -97.6831, label: "Springtown" },
  { lat: 32.8085, lng: -98.1128, label: "Mineral Wells" },
];

const customIcon = new L.DivIcon({
  className: 'custom-leaflet-icon',
  html: `<div style="width: 16px; height: 16px; background-color: #00694e; border: 2px solid #ffffff; border-radius: 50%; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
  popupAnchor: [0, -8]
});

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.23, 0.86, 0.39, 0.96] } },
};

const leafletPopupStyles = `
  .leaflet-popup-content-wrapper {
    background-color: #1a1a1a !important;
    color: white !important;
    border-radius: 8px !important;
    padding: 2px !important;
    box-shadow: 0 10px 15px -3px rgba(0,0,0,0.5) !important;
  }
  .leaflet-popup-tip {
    background-color: #1a1a1a !important;
  }
  .leaflet-popup-content {
    font-family: 'Space Grotesk', sans-serif !important;
    font-weight: 700 !important;
    font-size: 13px !important;
    text-transform: uppercase !important;
    letter-spacing: 0.05em !important;
    margin: 8px 12px !important;
  }
  .leaflet-container {
    background-color: #1a1a1a !important;
  }
`;

export const LocationsWeServe = () => {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-[20%] right-[10%] w-72 h-72 bg-amber/5 rounded-full blur-[100px]"
          animate={{ x: [0, -50, 0], y: [0, 50, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[20%] left-[10%] w-80 h-80 bg-forest/5 rounded-full blur-[100px]"
          animate={{ x: [0, 50, 0], y: [0, -50, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <style>{leafletPopupStyles}</style>
      <motion.div
        className="max-w-7xl mx-auto space-y-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15 } } }}
      >
        <motion.div className="text-center space-y-4" variants={fadeInUp}>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight">
            <span className="text-white">Locations We</span>{' '}
            <span className="text-amber">Serve</span>
          </h2>
          <p className="text-sm md:text-base tracking-[0.2em] font-bold text-white/50 uppercase">Proudly serving Fort Worth and surrounding areas.</p>

          {/* Location pill list */}
          <div className="flex flex-wrap justify-center gap-2 mt-4 max-w-4xl mx-auto">
            {["Fort Worth", "North Richland Hills", "Saginaw", "Aledo", "Weatherford", "Azle", "Springtown", "Mineral Wells"].map((city) => (
              <span key={city} className="bg-[#00694e]/10 border border-[#00694e]/40 rounded-full px-3 py-1 text-xs font-bold text-[#00694e]/90 hover:bg-[#00694e]/20 hover:border-[#00694e]/70 hover:text-[#00694e] transition-all duration-200">
                {city}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="w-full h-[400px] md:h-[500px] rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-white/5 bg-[#1a1a1a] relative z-0"
          variants={fadeInUp}
        >
          <MapContainer
            center={[32.8, -97.6]}
            zoom={9}
            scrollWheelZoom={false}
            style={{ height: '100%', width: '100%' }}
            attributionControl={false}
          >
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
            {servedLocations.map((loc, idx) => (
              <Marker
                key={idx}
                position={[loc.lat, loc.lng]}
                icon={customIcon}
              >
                <Popup>{loc.label}</Popup>
              </Marker>
            ))}
          </MapContainer>
        </motion.div>
      </motion.div>
    </section>
  );
};
