import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowRight } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-36 pb-20 bg-buildright-navy text-slate-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center space-y-6 p-8 rounded-3xl glass-panel border border-buildright-bronze/30">
        <div className="w-16 h-16 rounded-2xl bg-buildright-midnight text-buildright-bronze flex items-center justify-center mx-auto border border-buildright-bronze/20">
          <Compass size={32} />
        </div>
        <div className="space-y-2">
          <div className="text-xs font-mono text-buildright-champagne uppercase">404 • Page Not Located</div>
          <h1 className="text-3xl font-display font-bold text-white">
            Off-Site Destination
          </h1>
          <p className="text-sm text-slate-300">
            The requested drawing or architectural URL does not exist on the BuildRight server.
          </p>
        </div>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-buildright-bronze hover:bg-buildright-bronzeLight text-white font-medium text-sm transition-all"
          >
            <span>Return to Site Overview</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};
