"use client";

import { useInView } from "react-intersection-observer";
import { Dumbbell, Heart, User, Flame, ArrowRight } from "lucide-react";

const programs = [
  {
    icon: Dumbbell,
    title: "Prise de Masse",
    subtitle: "Musculation avancée",
    description:
      "Programme structuré pour développer ta masse musculaire avec des techniques de progression adaptées à ton niveau.",
    features: ["Squats & développés", "Isolation musculaire", "Surcharge progressive", "Nutrition adaptée"],
    color: "from-yellow-900/30 to-transparent",
    delay: 0,
  },
  {
    icon: Heart,
    title: "Cardio & Endurance",
    subtitle: "Renforcement cardio",
    description:
      "Améliore ta capacité cardiovasculaire et brûle les graisses avec nos programmes cardio intensifs.",
    features: ["HIIT & circuit training", "Course & vélo", "Aérobic guidé", "Suivi fréquence cardiaque"],
    color: "from-red-900/20 to-transparent",
    delay: 100,
  },
  {
    icon: User,
    title: "Coaching Personnalisé",
    subtitle: "Suivi individuel",
    description:
      "Nos coachs certifiés conçoivent un programme 100% personnalisé selon tes objectifs et ton profil.",
    features: ["Bilan initial gratuit", "Programme sur mesure", "3 séances / semaine", "Suivi nutritionnel"],
    color: "from-blue-900/20 to-transparent",
    highlight: true,
    delay: 200,
  },
  {
    icon: Flame,
    title: "Prise en Forme",
    subtitle: "Remise en condition",
    description:
      "Idéal pour les débutants, ce programme remet ton corps en forme progressivement et efficacement.",
    features: ["Exercices accessibles", "Progression douce", "Cardio modéré", "Mobilité & flexibilité"],
    color: "from-orange-900/20 to-transparent",
    delay: 300,
  },
];

export default function Programs() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="programmes" className="relative py-28 bg-[#0A0A0A] overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent to-gold/40" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 -left-40 w-80 h-80 rounded-full bg-gold/5 blur-3xl" />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-gold text-xs font-bold tracking-[0.3em] uppercase mb-4 block">
            — Nos Programmes —
          </span>
          <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] tracking-wider text-white mb-5">
            CHOISISSEZ VOTRE{" "}
            <span className="gold-text">VOIE</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Des programmes conçus par des experts pour maximiser tes résultats,
            quel que soit ton niveau.
          </p>
          <div className="section-divider mx-auto mt-6" />
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map(({ icon: Icon, title, subtitle, description, features, highlight, color, delay }) => (
            <div
              key={title}
              className={`card-hover relative rounded-2xl border overflow-hidden group cursor-pointer transition-all duration-700 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              } ${
                highlight
                  ? "border-gold/50 bg-gradient-to-b from-gold/10 to-dark-200 border-glow-animate"
                  : "border-white/8 bg-dark-200 hover:border-gold/40"
              }`}
              style={{ transitionDelay: `${delay}ms` }}
            >
              {/* Inner gradient */}
              <div className={`absolute inset-0 bg-gradient-to-b ${color} opacity-50`} />

              {/* Top accent line */}
              {highlight && (
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent" />
              )}

              <div className="relative p-6">
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 ${
                    highlight ? "bg-gold/20 border border-gold/40" : "bg-white/5 border border-white/10 group-hover:bg-gold/10 group-hover:border-gold/20"
                  }`}
                >
                  <Icon
                    className={`w-6 h-6 ${highlight ? "text-gold" : "text-white/60 group-hover:text-gold"} transition-colors duration-300`}
                  />
                </div>

                {/* Title */}
                <div className="mb-1">
                  <span className="text-white/40 text-xs tracking-wider uppercase">{subtitle}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 tracking-wide group-hover:text-gold transition-colors duration-300">
                  {title}
                </h3>

                {/* Description */}
                <p className="text-white/50 text-sm leading-relaxed mb-5">{description}</p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-white/60">
                      <span className="text-gold mt-0.5 flex-shrink-0">✦</span>
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-gold/70 group-hover:text-gold transition-colors duration-300">
                  En savoir plus
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`text-center mt-14 transition-all duration-700 delay-500 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p className="text-white/40 text-sm mb-5">
            Pas sûr de quel programme choisir ?
          </p>
          <a
            href="https://wa.me/25377000000"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold px-10 py-4 rounded-full text-sm font-bold tracking-widest uppercase inline-block"
          >
            Consultation gratuite
          </a>
        </div>
      </div>
    </section>
  );
}
