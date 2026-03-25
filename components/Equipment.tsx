"use client";

import { useInView } from "react-intersection-observer";
import { CheckCircle, Dumbbell, Activity, Waves, Coffee } from "lucide-react";

const equipmentList = [
  "Machines cardio haut de gamme (tapis, vélos, elliptiques)",
  "Haltères libres de 1 à 60 kg",
  "Appareils guidés pour chaque groupe musculaire",
  "Barres olympiques & plateaux de disques",
  "Racks de squat & bancs multifonctions",
  "Câbles et poulies professionnels",
  "Zone de stretching & mobilité",
  "Vestiaires modernes & douches",
  "Salle privée réservée aux femmes (accès exclusif)",
  "Parking privé sécurisé gratuit",
  "Accès sécurisé : carte d'accès, empreinte digitale & reconnaissance faciale",
];

const services = [
  { icon: Dumbbell, label: "Musculation", desc: "Zone dédiée aux poids libres et machines" },
  { icon: Activity, label: "Cardio", desc: "Espace cardio avec équipements de pointe" },
  { icon: Waves, label: "Piscine", desc: "Piscine disponible sur abonnement mensuel" },
  { icon: Coffee, label: "Bar Protéiné", desc: "Shakes, espresso et suppléments sur place" },
];

const stats = [
  { value: "500m²", label: "Surface totale" },
  { value: "50+", label: "Équipements" },
  { value: "24h/24", label: "Ouverture" },
];

export default function Equipment() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="equipements" className="relative py-28 bg-[#0D0D0D] overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold/3 rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-20 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-gold text-xs font-bold tracking-[0.3em] uppercase mb-4 block">
            — Nos Installations —
          </span>
          <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] tracking-wider text-white mb-5">
            MATÉRIEL{" "}
            <span className="gold-text">D'ÉLITE</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Des équipements professionnels sélectionnés pour te permettre de performer
            au plus haut niveau.
          </p>
          <div className="section-divider mx-auto mt-6" />
        </div>

        {/* Main two-column layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Left — Visual */}
          <div
            className={`relative transition-all duration-800 ${
              inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            {/* Gym interior representation */}
            <div className="relative rounded-2xl overflow-hidden border border-gold/20 aspect-[4/3]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#1a1200] via-[#111108] to-[#0a0a0a]" />

              {/* Grid of equipment icons */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="grid grid-cols-4 gap-4 p-8 opacity-30">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <div
                      key={i}
                      className="w-12 h-12 border border-gold/30 rounded-lg flex items-center justify-center"
                      style={{ opacity: Math.random() > 0.5 ? 1 : 0.4 }}
                    >
                      <Dumbbell className="w-5 h-5 text-gold" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Overlay text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full border-2 border-gold/40 bg-gold/10 flex items-center justify-center mx-auto mb-4">
                    <Dumbbell className="w-10 h-10 text-gold" />
                  </div>
                  <p className="font-display text-3xl text-white tracking-widest">SALLE DE SPORT</p>
                  <p className="text-gold/60 text-sm tracking-[0.2em] mt-2">ÉQUIPEMENTS PREMIUM</p>
                </div>
              </div>

              {/* Amber light simulation */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/10 rounded-full blur-2xl" />
              <div className="absolute bottom-0 left-1/4 w-32 h-32 bg-gold/8 rounded-full blur-xl" />

              {/* Corner frames */}
              <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-gold/50" />
              <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-gold/50" />
              <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-gold/50" />
              <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-gold/50" />
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4 mt-4">
              {stats.map(({ value, label }) => (
                <div key={label} className="text-center bg-dark-200 border border-white/8 rounded-xl py-4 px-2">
                  <div className="font-display text-2xl text-gold tracking-wider">{value}</div>
                  <div className="text-white/40 text-xs mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Equipment list */}
          <div
            className={`transition-all duration-800 delay-200 ${
              inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <h3 className="font-display text-3xl text-white tracking-wider mb-8">
              TOUT CE DONT TU AS
              <br />
              <span className="gold-text">BESOIN</span>
            </h3>

            <ul className="space-y-4 mb-10">
              {equipmentList.map((item, i) => (
                <li
                  key={item}
                  className="flex items-start gap-3 group"
                  style={{
                    transition: `all 0.5s ease ${i * 60}ms`,
                    opacity: inView ? 1 : 0,
                    transform: inView ? "none" : "translateX(20px)",
                  }}
                >
                  <CheckCircle className="w-5 h-5 text-gold flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-200" />
                  <span className="text-white/70 text-sm leading-relaxed hover:text-white transition-colors duration-200">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <a
              href="https://wa.me/25377000000"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold px-8 py-3.5 rounded-full text-sm font-bold tracking-widest uppercase inline-block"
            >
              Visiter la salle
            </a>
          </div>
        </div>

        {/* Services grid */}
        <div
          className={`grid grid-cols-2 lg:grid-cols-4 gap-4 transition-all duration-700 delay-400 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {services.map(({ icon: Icon, label, desc }) => (
            <div
              key={label}
              className="card-hover bg-dark-200 border border-white/8 rounded-2xl p-5 text-center group"
            >
              <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-gold/20 transition-all duration-300">
                <Icon className="w-6 h-6 text-gold" />
              </div>
              <h4 className="text-white font-bold mb-1.5 group-hover:text-gold transition-colors duration-300">
                {label}
              </h4>
              <p className="text-white/40 text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
