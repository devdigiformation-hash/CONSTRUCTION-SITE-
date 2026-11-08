import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface ServiceCardProps {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  metrics: string;
  icon: React.ReactNode;
  link: string;
  badge?: string;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  subtitle,
  description,
  deliverables,
  metrics,
  icon,
  link,
  badge
}) => {
  return (
    <div className="glass-card-interactive rounded-2xl p-6 sm:p-8 flex flex-col justify-between group relative overflow-hidden">
      {/* Background Accent Glow */}
      <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-buildright-bronze/10 blur-2xl group-hover:bg-buildright-bronze/20 transition-all pointer-events-none" />

      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="p-3.5 rounded-xl bg-buildright-midnight border border-buildright-bronze/30 text-buildright-champagne group-hover:scale-110 transition-transform">
            {icon}
          </div>
          {badge && (
            <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-buildright-bronze/15 text-buildright-champagne border border-buildright-bronze/30">
              {badge}
            </span>
          )}
        </div>

        <div className="text-xs font-mono text-buildright-champagne uppercase tracking-wider mb-1">
          {subtitle}
        </div>
        <h3 className="text-xl sm:text-2xl font-display font-bold text-white group-hover:text-buildright-champagne transition-colors">
          {title}
        </h3>
        <p className="text-slate-300 text-sm mt-3 leading-relaxed">
          {description}
        </p>

        {/* Deliverables Checklist */}
        <div className="mt-6 pt-6 border-t border-white/5 space-y-2">
          {deliverables.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-300">
              <CheckCircle2 size={13} className="text-buildright-bronze shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 pt-4 flex items-center justify-between">
        <div className="text-xs font-mono text-buildright-champagne">
          {metrics}
        </div>
        <Link
          to={link}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-buildright-champagne transition-colors"
        >
          <span>Explore Service</span>
          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};
