import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import businesses from '../data/businesses.json';

const CATEGORIES = ['All', ...Array.from(new Set(businesses.map((b) => b.category))).sort()];
const LOCATION_TYPES = ['All', 'Urban', 'Rural', 'Urban/Rural', 'Anywhere'];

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

export default function Directory() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [locationType, setLocationType] = useState('All');
  const [maxCap, setMaxCap] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return businesses.filter((b) => {
      const matchSearch =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q);
      const matchCat = category === 'All' || b.category === category;
      const matchLoc =
        locationType === 'All' ||
        b.locationType.toLowerCase().includes(locationType.toLowerCase());
      const matchCap = !maxCap || b.minCapital <= parseInt(maxCap);
      return matchSearch && matchCat && matchLoc && matchCap;
    });
  }, [search, category, locationType, maxCap]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 glass border-b border-teal/10">
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => navigate('/')} className="text-teal text-sm font-medium">
            ← Back
          </button>
          <span className="text-lg font-black tracking-widest text-white text-glow">PINION</span>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`text-sm px-3 py-1.5 rounded-full border transition-colors ${
              showFilters
                ? 'bg-teal text-navy border-teal font-semibold'
                : 'border-teal/30 text-teal hover:bg-teal/10'
            }`}
          >
            Filters
          </button>
        </div>

        {/* Search */}
        <div className="px-4 pb-3">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-teal/60 text-sm">🔍</span>
            <input
              type="text"
              placeholder="Search businesses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white/5 border border-teal/20 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-[#D9E6F2]/40 focus:outline-none focus:border-teal/50 transition-colors"
            />
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="px-4 pb-4 space-y-3 border-t border-teal/10 pt-3">
            <div>
              <label className="text-xs text-teal/70 uppercase tracking-wider mb-1.5 block">Category</label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCategory(c)}
                    className={`text-xs px-3 py-1 rounded-full border transition-colors ${
                      category === c
                        ? 'bg-teal text-navy border-teal font-semibold'
                        : 'border-teal/20 text-[#D9E6F2] hover:border-teal/40'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-teal/70 uppercase tracking-wider mb-1.5 block">Location Type</label>
              <div className="flex flex-wrap gap-2">
                {LOCATION_TYPES.map((l) => (
                  <button
                    key={l}
                    onClick={() => setLocationType(l)}
                    className={`text-xs px-3 py-1 rounded-full border transition-colors ${
                      locationType === l
                        ? 'bg-teal text-navy border-teal font-semibold'
                        : 'border-teal/20 text-[#D9E6F2] hover:border-teal/40'
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-teal/70 uppercase tracking-wider mb-1.5 block">
                Max Starting Capital (₦)
              </label>
              <input
                type="number"
                placeholder="e.g. 100000"
                value={maxCap}
                onChange={(e) => setMaxCap(e.target.value)}
                className="w-full bg-white/5 border border-teal/20 rounded-xl px-3 py-2 text-sm text-white placeholder-[#D9E6F2]/40 focus:outline-none focus:border-teal/50"
              />
            </div>
            <button
              onClick={() => { setCategory('All'); setLocationType('All'); setMaxCap(''); setSearch(''); }}
              className="text-xs text-purple/80 hover:text-purple underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </header>

      {/* Results count */}
      <div className="px-4 py-3 flex items-center justify-between">
        <p className="text-[#D9E6F2]/60 text-xs">
          {filtered.length} of {businesses.length} businesses
        </p>
        <p className="text-teal text-xs font-medium">Tap any card to explore →</p>
      </div>

      {/* Cards Grid */}
      <div className="px-4 pb-8 grid grid-cols-1 gap-3">
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-4xl mb-3">🔍</p>
            <p className="text-[#D9E6F2]/60 text-sm">No businesses match your search.</p>
            <button
              onClick={() => { setSearch(''); setCategory('All'); setLocationType('All'); setMaxCap(''); }}
              className="mt-4 text-teal text-sm underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          filtered.map((biz) => (
            <button
              key={biz.id}
              onClick={() => navigate(`/business/${biz.id}`)}
              className="glass rounded-2xl p-4 text-left card-hover border border-transparent w-full"
            >
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-xl bg-teal/10 border border-teal/20 flex items-center justify-center text-xl flex-shrink-0">
                  {CATEGORY_ICONS[biz.category] || '💼'}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-white text-sm leading-snug mb-0.5">
                    {biz.name}
                  </h3>
                  <span className="text-teal text-xs font-medium">{biz.category}</span>
                  <p className="text-[#D9E6F2]/60 text-xs mt-1 leading-relaxed line-clamp-2">
                    {biz.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
                <div className="flex items-center gap-1">
                  <span className="text-xs text-[#D9E6F2]/50">Capital:</span>
                  <span className="text-xs text-white font-medium">
                    {formatNaira(biz.minCapital)} – {formatNaira(biz.maxCapital)}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-xs text-[#D9E6F2]/50">📍</span>
                  <span className="text-xs text-[#D9E6F2]/70">{biz.locationType}</span>
                </div>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
