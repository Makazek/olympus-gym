"use client";

import { useInView } from "react-intersection-observer";
import { Smartphone, Cpu, Trophy } from "lucide-react";

const upcoming = [
  {
    icon: Cpu,
    tag: "Technologie",
    title: "Analyse Corporelle Complète",
    desc: "Un bilan physique complet en quelques secondes : composition corporelle, masse musculaire, métabolisme et plus encore.",
  },
  {
    icon: Smartphone,
    tag: "Digital",
    title: "Application Mobile Olympus",
    desc: "Suis ta progression, réserve tes séances et reste connecté avec ton coach, directement depuis ton téléphone.",
  },
  {
    icon: Trophy,
    tag: "Compétition",
    title: "Challenges & Compétitions",
    desc: "Défis entre membres, tournois internes et récompenses pour les plus performants. Le niveau monte.",
  },
];

export default function ComingSoon() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });

  return (
    <section id="bientot" className="relative py-28 bg-[#080808] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-gold/4 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(212,160,23,1) 0px, rgba(212,160,23,1) 1px, transparent 1px, transparent 40px)",
          }}
        />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-gold/30 bg-gold/5 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold" />
            </span>
            <span className="text-gold text-xs font-bold tracking-[0.3em] uppercase">Bientôt disponible</span>
          </div>

          <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] tracking-wider text-white mb-5">
            CE QUI <span className="gold-text">ARRIVE</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Olympus évolue en permanence. Voici un aperçu de ce que nous préparons pour toi.
          </p>
          <div className="section-divider mx-auto mt-6" />
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {upcoming.map(({ icon: Icon, tag, title, desc }, i) => (
            <div
              key={title}
              className={`relative group rounded-2xl border border-white/8 bg-dark-200 overflow-hidden transition-all duration-700 hover:border-gold/30 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Top shimmer on hover */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/0 to-transparent group-hover:via-gold/50 transition-all duration-500" />
              {/* Corner glow */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-gold/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="p-7">
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-5 group-hover:bg-gold/20 transition-all duration-300">
                  <Icon className="w-6 h-6 text-gold" />
                </div>
                <p className="text-gold/60 text-xs tracking-[0.2em] uppercase font-bold mb-1">{tag}</p>
                <h3 className="font-display text-xl text-white tracking-wider mb-3">{title}</h3>
                <p className="text-white/45 text-sm leading-relaxed">{desc}</p>
              </div>

              <div className="px-7 py-3 border-t border-white/5 bg-white/[0.02] flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-gold/40 animate-pulse" />
                <span className="text-white/25 text-xs tracking-wider">Abonnés notifiés en avant-première</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`mt-14 text-center transition-all duration-700 delay-400 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <p className="text-white/30 text-sm mb-5">Tu veux être parmi les premiers à en profiter ?</p>
          <a
            href="https://wa.me/25377000000"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline px-8 py-3.5 rounded-full text-sm font-bold tracking-widest uppercase inline-block"
          >
            Rejoindre la liste d'attente
          </a>
        </div>

      </div>
    </section>
  );
}
