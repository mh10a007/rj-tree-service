import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
  key?: React.Key;
}

const FeatureCard = ({ icon: Icon, title, description, index }: FeatureCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1, duration: 0.5 }}
    className="bg-white/[0.03] border border-white/5 rounded-2xl p-6 hover:bg-white/[0.06] transition-colors duration-200 group h-full"
  >
    <div className="w-12 h-12 rounded-xl bg-amber/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
      <Icon className="w-6 h-6 text-amber" />
    </div>
    <h4 className="text-white font-bold text-lg mb-2">{title}</h4>
    <p className="text-white/60 text-sm leading-relaxed">{description}</p>
  </motion.div>
);

export const ServiceFeatures = ({ features }: { features: Array<{ icon: LucideIcon; title: string, description: string }> }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 pb-12">
    {features.map((feature, i) => (
      <FeatureCard
        key={i}
        icon={feature.icon}
        title={feature.title}
        description={feature.description}
        index={i}
      />
    ))}
  </div>
);
