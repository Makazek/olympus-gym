"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Zap, Users, Trophy } from "lucide-react";
import Image from "next/image";

const stats = [
  { icon: Users, value: "200+", label: "Membres actifs" },
  { icon: Trophy, value: "3", label: "Disciplines" },
  { icon: Zap, value: "100%", label: "Résultats garantis" },
];

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const videoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  const handleScrollDown = () => {
    document.getElementById("programmes")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="accueil"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0 z-0">
        {/* Dark base */}
        <div className="absolute inset-0 bg-[#080808]" />

        {/* Abstract gym silhouette / gradient shapes */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Gold glow orb top-right */}
          <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-gold/10 blur-[120px] animate-pulse" />
          {/* Subtle left accent */}
          <div className="absolute bottom-0 -left-20 w-[400px] h-[400px] rounded-full bg-gold/5 blur-[100px]" />
        </div>

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(212,160,23,1) 1px, transparent 1px), linear-gradient(90deg, rgba(212,160,23,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Diagonal accent lines */}
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <div
            className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-gold to-transparent"
            style={{ transform: "rotate(15deg) translateX(200px)" }}
          />
          <div
            className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-gold/50 to-transparent"
            style={{ transform: "rotate(15deg) translateX(200px)" }}
          />
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0A0A0A] to-transparent z-10" />
      </div>

      {/* Hero content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — Text */}
          <div>
            {/* Badge */}
            <div
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/5 mb-6 transition-all duration-700 ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">
                Gym Premium — Djibouti
              </span>
            </div>

            {/* Headline */}
            <h1
              className={`font-display leading-[0.9] mb-6 transition-all duration-700 delay-150 ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <span className="block text-white text-[clamp(3.5rem,8vw,7rem)] tracking-wider">
                FORGE
              </span>
              <span className="block text-[clamp(3.5rem,8vw,7rem)] tracking-wider gold-shimmer">
                TON CORPS
              </span>
              <span className="block text-white text-[clamp(3.5rem,8vw,7rem)] tracking-wider">
                D'ÉLITE
              </span>
            </h1>

            {/* Subtitle */}
            <p
              className={`text-white/60 text-lg leading-relaxed max-w-lg mb-10 transition-all duration-700 delay-300 ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              La salle de sport premium de Djibouti. Équipements haut de gamme,
              coachs professionnels et programmes sur mesure pour forger le corps
              que tu mérites.
            </p>

            {/* CTA Buttons */}
            <div
              className={`flex flex-wrap gap-4 mb-14 transition-all duration-700 delay-500 ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <a
                href="https://wa.me/25377000000"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold px-8 py-4 rounded-full text-sm font-bold tracking-widest uppercase"
              >
                Commencer maintenant
              </a>
              <button
                onClick={() => document.getElementById("tarifs")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-outline px-8 py-4 rounded-full text-sm font-bold tracking-widest uppercase"
              >
                Voir les tarifs
              </button>
            </div>

            {/* Stats */}
            <div
              className={`flex flex-wrap gap-8 transition-all duration-700 delay-700 ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              {stats.map(({ icon: Icon, value, label }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <div className="text-2xl font-display tracking-wider text-gold leading-none">
                      {value}
                    </div>
                    <div className="text-white/50 text-xs tracking-wider mt-0.5">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Visual */}
          <div
            className={`relative hidden lg:block transition-all duration-1000 delay-300 ${
              loaded ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            {/* Central glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gold/15 rounded-full blur-3xl" />

            {/* Main visual card */}
            <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-gold/20 shadow-2xl shadow-gold/10">
              {/* Dark background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a0a] via-[#111108] to-[#0a0a0a]" />

              {/* Decorative rings */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full border border-gold/10" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-52 rounded-full border border-gold/15" />

              {/* Gold glow behind logo */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full bg-gold/10 blur-3xl" />

              {/* Real logo centered */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-4">
                <Image
                  src="/logobg.png"
                  alt="Olympus Gym & Fitness"
                  width={240}
                  height={240}
                  className="w-52 h-52 object-contain drop-shadow-2xl animate-float"
                />
              </div>

              {/* Corner decorations */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-gold/40" />
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-gold/40" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-gold/40" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-gold/40" />

              {/* Bottom info strip */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <div className="text-center">
                  <p className="text-gold/80 text-xs tracking-[0.25em] uppercase mb-1">
                    Waafi Résidence, Gabode
                  </p>
                  <p className="text-white/50 text-xs">Djibouti</p>
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -left-8 top-1/3 bg-dark-200 border border-gold/20 rounded-xl px-4 py-3 shadow-xl animate-float">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-white/80 text-xs font-medium">Ouvert maintenant</span>
              </div>
            </div>

            <div className="absolute -right-6 bottom-1/3 bg-dark-200 border border-gold/20 rounded-xl px-4 py-3 shadow-xl"
              style={{ animation: "float 4s ease-in-out infinite 2s" }}>
              <div className="text-center">
                <div className="text-gold font-display text-xl">+200</div>
                <div className="text-white/50 text-xs">membres</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={handleScrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/30 hover:text-gold transition-colors duration-300 group"
      >
        <span className="text-xs tracking-[0.2em] uppercase font-medium">Découvrir</span>
        <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform duration-300 animate-bounce" />
      </button>
    </section>
  );
}
