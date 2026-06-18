import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import businesses from '../data/businesses.json';

const CATEGORY_ICONS = {
  'Food Production': '🍽️',
  'Agriculture': '🌾',
  'Personal Services': '💅',
  'Creative Services': '🎨',
  'Digital Services': '💻',
  'Professional Services': '📋',
  'Retail and Trading': '🛒',
  'Technical Services': '🔧',
  'Logistics': '🚚',
  'Environmental Services': '♻️',
  'Community Development': '🤝',
};

function formatNaira(n) {
  if (n >= 1000000) return `₦${(n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 1)}M`;
  if (n >= 1000) return `₦${(n / 1000).toFixed(0)}K`;
  return `₦${n}`;
}

const TABS = [
  { key: 'capital', label: 'Capital', icon: '💰' },
  { key: 'labour', label: 'Labour', icon: '👥' },
  { key: 'land', label: 'Land', icon: '📍' },
  { key: 'mentorship', label: 'Mentorship', icon: '🎓' },
];

function ResourceTile({ icon, label, url }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="glass rounded-xl p-4 flex items-center gap-3 card-hover border border-transparent active:scale-95 transition-transform"
    >
      <span className="text-2xl">{icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-white text-sm font-medium leading-snug">{label}</p>
        <p className="text-teal text-xs mt-0.5 truncate">{url.replace('https://', '').split('/')[0]}</p>
      </div>
      <span className="text-teal/60 text-xs flex-shrink-0">↗</span>
    </a>
  );
}

export default function BusinessDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('capital');

  const biz = businesses.find((b) => b.id === parseInt(id));

  if (!biz) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
        <p className="text-4xl mb-3">😕</p>
        <p className="text-white font-semibold mb-2">Business not found</p>
        <button onClick={() => navigate('/directory')} className="text-teal text-sm underline">
          Back to Directory
        </button>
      </div>
    );
  }

  const resources = {
    capital: [{ icon: '💰', label: biz.capitalLabel, url: biz.capitalResource }],
    labour: [{ icon: '👥', label: biz.labourLabel, url: biz.labourResource }],
    land: [{ icon: '📍', label: biz.landLabel, url: biz.landResource }],
    mentorship: [{ icon: '🎓', label: biz.mentorshipLabel, url: biz.mentorshipResource }],
  };

  return (
    <div className="min-h-screen flex flex-col pb-8">
      {/* Background glow */}
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-teal/5 to-transparent pointer-events-none" />

      {/* Header */}
      <header className="sticky top-0 z-30 glass border-b border-teal/10">
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => navigate('/directory')} className="text-teal text-sm font-medium">
            ← Directory
          </button>
          <span className="text-lg font-black tracking-widest text-white text-glow">PINION</span>
          <div className="w-16" />
        </div>
      </header>

      <div className="px-4 pt-5 relative">
        {/* Business header card */}
        <div className="glass rounded-2xl p-5 mb-5 glow-teal-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-teal/10 border border-teal/30 flex items-center justify-center text-3xl flex-shrink-0">
              {CATEGORY_ICONS[biz.category] || '💼'}
            </div>
            <div>
              <h1 className="text-white font-bold text-base leading-snug">{biz.name}</h1>
              <span className="text-teal text-xs font-semibold mt-0.5 block">{biz.category}</span>
            </div>
          </div>

          <p className="text-[#D9E6F2] text-sm leading-relaxed mb-4">{biz.description}</p>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/5 rounded-xl p-3">
              <p className="text-[#D9E6F2]/50 text-xs mb-1">Min. Capital</p>
              <p className="text-teal font-bold text-base">{formatNaira(biz.minCapital)}</p>
            </div>
            <div className="bg-white/5 rounded-xl p-3">
              <p className="text-[#D9E6F2]/50 text-xs mb-1">Max. Capital</p>
              <p className="text-purple font-bold text-base">{formatNaira(biz.maxCapital)}</p>
            </div>
            <div className="bg-white/5 rounded-xl p-3 col-span-2">
              <p className="text-[#D9E6F2]/50 text-xs mb-1">📍 Location Type</p>
              <p className="text-white font-medium text-sm">{biz.locationType}</p>
            </div>
          </div>
        </div>

        {/* Resource Hub */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="h-px flex-1 bg-teal/20" />
            <h2 className="text-teal text-xs font-bold uppercase tracking-widest">Resource Hub</h2>
            <div className="h-px flex-1 bg-teal/20" />
          </div>

          {/* Tabs */}
          <div className="grid grid-cols-4 gap-2 mb-4">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`rounded-xl py-2.5 flex flex-col items-center gap-1 text-xs font-semibold transition-all ${
                  activeTab === tab.key
                    ? 'bg-teal text-navy glow-teal-sm'
                    : 'glass text-[#D9E6F2]/70 hover:text-white'
                }`}
              >
                <span className="text-lg">{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Tab description */}
          <p className="text-[#D9E6F2]/50 text-xs mb-3 text-center">
            {activeTab === 'capital' && 'Funding sources & financial institutions for this business'}
            {activeTab === 'labour' && 'Platforms to find skilled workers & partners'}
            {activeTab === 'land' && 'Where to find business space, land, or property'}
            {activeTab === 'mentorship' && 'Learning resources & expert guidance for this business'}
          </p>

          {/* Resource tiles */}
          <div className="space-y-3">
            {resources[activeTab].map((r, i) => (
              <ResourceTile key={i} icon={r.icon} label={r.label} url={r.url} />
            ))}
          </div>

          {/* Four pillars reminder */}
          <div className="mt-6 glass rounded-2xl p-4">
            <p className="text-teal text-xs font-bold uppercase tracking-wider mb-3 text-center">
              The 4 Pillars of Business
            </p>
            <div className="grid grid-cols-4 gap-2 text-center">
              {[
                { icon: '🌍', label: 'Land' },
                { icon: '💰', label: 'Capital' },
                { icon: '👥', label: 'Labour' },
                { icon: '🧠', label: 'Management' },
              ].map((p) => (
                <div key={p.label} className="flex flex-col items-center gap-1">
                  <span className="text-xl">{p.icon}</span>
                  <span className="text-[#D9E6F2]/60 text-xs">{p.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
