import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Welcome() {
  const navigate = useNavigate();
  const [showCeo, setShowCeo] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstall, setShowInstall] = useState(false);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstall(true);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') setShowInstall(false);
    setDeferredPrompt(null);
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-teal/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-0 w-64 h-64 rounded-full bg-purple/5 blur-3xl pointer-events-none" />

      {/* Header */}
      <header className="flex items-center justify-between px-5 pt-8 pb-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-widest text-white text-glow">PINION</span>
        </div>
        {showInstall && (
          <button
            onClick={handleInstall}
            className="text-xs px-3 py-1.5 rounded-full border border-teal/40 text-teal hover:bg-teal/10 transition-colors"
          >
            ⬇ Install App
          </button>
        )}
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-5 text-center py-8">
        <div className="relative mb-8">
          <div className="absolute inset-0 rounded-full bg-teal/10 blur-2xl scale-150" />
          <h1 className="relative text-6xl font-black tracking-widest text-white text-glow leading-none">
            PINION
          </h1>
        </div>

        <p className="text-xl font-semibold text-teal tracking-widest uppercase mb-6 text-glow">
          Discover. Start. Grow.
        </p>

        <p className="text-[#D9E6F2] text-base leading-relaxed max-w-xs mb-10">
          PINION helps aspiring entrepreneurs discover profitable business opportunities and access
          the resources needed to start and grow successfully.
        </p>

        {/* CEO Message Toggle */}
        <button
          onClick={() => setShowCeo(!showCeo)}
          className="glass rounded-xl px-5 py-3 mb-6 w-full max-w-sm flex items-center justify-between text-sm text-[#D9E6F2] transition-all hover:border-teal/30"
        >
          <span className="flex items-center gap-2">
            <span className="text-teal">✦</span>
            A Word From Our CEO
          </span>
          <span className="text-teal text-xs">{showCeo ? '▲' : '▼'}</span>
        </button>

        {showCeo && (
          <div className="glass rounded-2xl p-5 mb-8 w-full max-w-sm text-left glow-teal-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-teal/20 border border-teal/30 flex items-center justify-center text-teal font-bold text-sm">
                OJ
              </div>
              <div>
                <p className="font-semibold text-white text-sm">Odeh Joseph Okanga</p>
                <p className="text-[#D9E6F2] text-xs">CEO, PINION</p>
              </div>
            </div>
            <p className="text-[#D9E6F2] text-sm leading-relaxed mb-3">
              "Africa is full of opportunity, but opportunity alone is not enough — you need a
              starting point, a direction, and the right resources to move forward.
            </p>
            <p className="text-[#D9E6F2] text-sm leading-relaxed mb-3">
              PINION was built for every young person who has the drive to build something but
              doesn't know where to begin. Our mission is simple: reduce unemployment by connecting
              aspiring entrepreneurs to real business opportunities and the tools they need to launch.
            </p>
            <p className="text-[#D9E6F2] text-sm leading-relaxed mb-3">
              Whether you have ₦5,000 or ₦500,000 — there is a business in here for you. We are
              growing PINION to become Africa's leading entrepreneurship platform, a place where
              anyone, anywhere, can discover, start, and grow a business they are proud of.
            </p>
            <p className="text-teal text-sm font-semibold">
              Your journey starts today. Don't wait."
            </p>
            <p className="text-[#D9E6F2] text-xs mt-3 font-medium">— Odeh Joseph Okanga</p>
          </div>
        )}

        {/* CTA */}
        <button
          onClick={() => navigate('/directory')}
          className="relative w-full max-w-sm py-4 rounded-2xl bg-teal text-navy font-black text-lg tracking-wide btn-glow transition-all active:scale-95"
        >
          <span className="relative">START MY BUSINESS NOW →</span>
        </button>

        <p className="text-[#D9E6F2]/50 text-xs mt-6">40 business opportunities • Free forever</p>
      </main>

      {/* Footer */}
      <footer className="text-center pb-8 text-[#D9E6F2]/30 text-xs">
        © 2025 PINION. Empowering Africa's Entrepreneurs.
      </footer>
    </div>
  );
}
