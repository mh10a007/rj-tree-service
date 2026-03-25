import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const texasLocations = [
  { lat: 32.75, lng: -97.33, label: "Fort Worth Job 1" },
  { lat: 32.76, lng: -97.35, label: "Fort Worth Job 2" },
  { lat: 32.83, lng: -97.22, label: "NRH Removal" },
  { lat: 32.86, lng: -97.36, label: "Saginaw Trimming" },
  { lat: 32.69, lng: -97.60, label: "Aledo Emergency" },
  { lat: 32.75, lng: -97.79, label: "Weatherford Job" },
  { lat: 32.89, lng: -97.55, label: "Azle Job" },
  { lat: 32.96, lng: -97.68, label: "Springtown Removal" },
  { lat: 32.80, lng: -98.11, label: "Mineral Wells Emergency" },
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

// Internal styles for the dark popup logic 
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

export const SuccessMap = () => {
  const [addressMap, setAddressMap] = useState<Record<string, string>>({});

  const fetchAddress = async (lat: number, lng: number, label: string) => {
    if (addressMap[label]) return; // Already fetched
    try {
      // Free nominatim OSM reverse geocoding API
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`);
      const data = await res.json();
      if (data && data.address) {
        const addr = data.address;
        const street = [addr.house_number, addr.road].filter(Boolean).join(' ');
        const city = addr.city || addr.town || addr.village || addr.suburb || '';
        const formatted = street ? `${street}${city ? `, ${city}` : ''}` : (data.display_name || "Address Unknown").split(',').slice(0, 2).join(',');
        setAddressMap(prev => ({ ...prev, [label]: formatted }));
      } else if (data && data.display_name) {
        const parts = data.display_name.split(',');
        const conciseAddress = parts.slice(0, 2).join(',').trim();
        setAddressMap(prev => ({ ...prev, [label]: conciseAddress }));
      }
    } catch (e) {
      console.error("Reverse geocoding failed", e);
      setAddressMap(prev => ({ ...prev, [label]: "ADDRESS NOT FOUND" }));
    }
  };

  return (
    <section className="py-24 px-4">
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
            <span className="text-white">Success</span>{' '}
            <span className="text-amber">Map</span>
          </h2>
          <p className="text-sm md:text-base tracking-[0.2em] font-bold text-white/50 uppercase">70+ high-precision jobs completed in our service area.</p>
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
            {/* 
               Dark Matter tile layer by CartoDB (Free and looks amazing in Dark Mode).
            */}
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
            {texasLocations.map((loc, idx) => (
              <Marker
                key={idx}
                position={[loc.lat, loc.lng]}
                icon={customIcon}
                eventHandlers={{
                  click: () => {
                    fetchAddress(loc.lat, loc.lng, loc.label);
                  },
                }}
              >
                <Popup>
                  {addressMap[loc.label] ? addressMap[loc.label] : "FETCHING ADDRESS..."}
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </motion.div>
      </motion.div>
    </section>
  );
};
