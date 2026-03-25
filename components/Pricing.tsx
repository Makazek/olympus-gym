"use client";

import { useInView } from "react-intersection-observer";
import { useState } from "react";
import { Check, Star, Shield, Crown, Flame } from "lucide-react";

type Gender = "homme" | "femme";
type Period = "journalier" | "mensuel" | "trimestriel" | "semestriel" | "annuel";

const gymPrices: Record<Gender, Record<Period, number>> = {
  homme: { journalier: 2000, mensuel: 20000, trimestriel: 57000, semestriel: 102000, annuel: 192000 },
  femme: { journalier: 2000, mensuel: 17000, trimestriel: 48000, semestriel: 90000, annuel: 168000 },
};

const periodLabels: Record<Period, string> = {
  journalier: "Journalier",
  mensuel: "Mensuel",
  trimestriel: "Trimestriel",
  semestriel: "Semestriel",
  annuel: "Annuel",
};

const periodDuration: Record<Period, string> = {
  journalier: "par jour",
  mensuel: "par mois",
  trimestriel: "pour 3 mois",
  semestriel: "pour 6 mois",
  annuel: "pour 1 an",
};

const savings: Record<Period, string | null> = {
  journalier: null,
  mensuel: null,
  trimestriel: "Économisez ~5%",
  semestriel: "Économisez ~10%",
  annuel: "Économisez ~20%",
};

const gymFeatures = [
  "Accès salle de musculation complète",
  "Espace cardio équipé",
  "Zone aérobic & stretching",
  "Vestiaires & douches modernes",
  "Encadrement par nos coachs",
  "Accès sécurisé : carte d'accès, empreinte & visage",
  "Parking privé gratuit inclus",
  "Salle privée réservée aux femmes",
];

// ── Packs ─────────────────────────────────────────────────────────
const packs = [
  {
    id: "performance",
    icon: Shield,
    name: "PERFORMANCE",
    tagline: "Gym + Piscine + Sécurité",
    prices: { homme: 28000, femme: 24000 },
    period: "par mois",
    badge: null,
    highlighted: false,
    savings: { homme: "Économisez 7 000 FDJ/mois", femme: "Économisez 8 000 FDJ/mois" },
    features: [
      "Accès salle musculation & cardio",
      "Zone aérobic & stretching",
      "Piscine 2 séances / semaine",
      "Parking privé sécurisé inclus",
      "Accès par carte, empreinte & reconnaissance faciale",
      "Vestiaires & douches premium",
    ],
    extras: [],
  },
  {
    id: "premium",
    icon: Star,
    name: "PREMIUM",
    tagline: "Le plus populaire",
    prices: { homme: 33000, femme: 30000 },
    period: "par mois",
    badge: "Populaire",
    highlighted: true,
    savings: { homme: "Économisez 15 000 FDJ/mois", femme: "Économisez 12 000 FDJ/mois" },
    features: [
      "Tout le Performance inclus",
      "Piscine accès illimité",
      "4 séances coaching / mois",
      "Suivi de progression mensuel",
      "Réduction 10% sur le bar",
    ],
    extras: ["Bilan de forme initial offert"],
  },
  {
    id: "elite",
    icon: Crown,
    name: "ÉLITE",
    tagline: "L'expérience absolue",
    prices: { homme: 52000, femme: 48000 },
    period: "par mois",
    badge: "Tout inclus",
    highlighted: false,
    savings: { homme: "Économisez ~17 000 FDJ/mois", femme: "Économisez ~14 000 FDJ/mois" },
    features: [
      "Tout le Premium inclus",
      "Coaching personnalisé 3x/semaine",
      "2 massages suédois / mois",
      "25% de réduction sur le bar",
      "Parking VIP dédié",
    ],
    extras: ["Programme nutrition complet", "Suivi performances mensuel"],
  },
];

// ── Premium services ────────────────────────────────────────────────
const premiumServices = [
  {
    title: "Personal Trainer",
    emoji: "💪",
    items: [
      { label: "Coaching privé aérobic & fitness", sublabel: "3 séances / semaine", price: "20 000 FDJ/mois" },
    ],
  },
  {
    title: "Massage",
    emoji: "🧘",
    items: [
      { label: "Massage suédois", sublabel: "45 min", price: "7 000 FDJ" },
      { label: "Massage deep tissue", sublabel: "45 min", price: "8 000 FDJ" },
      { label: "Abonnement 4 séances", sublabel: "Économique", price: "20 000 FDJ" },
    ],
  },
  {
    title: "Piscine",
    emoji: "🏊",
    items: [
      { label: "Accès journalier", sublabel: "Sans engagement", price: "3 000 FDJ" },
      { label: "Abonnement mensuel", sublabel: "Accès illimité", price: "15 000 FDJ" },
    ],
  },
];

// ── Bar ─────────────────────────────────────────────────────────────
const barItems = [
  { label: "Mass protéine", price: "1 200 FDJ" },
  { label: "Mass protéine + créatine", price: "1 500 FDJ" },
  { label: "Whey protéine", price: "1 500 FDJ" },
  { label: "Whey + créatine", price: "1 800 FDJ" },
  { label: "Espresso", price: "400 FDJ" },
  { label: "Café latte", price: "700 FDJ" },
  { label: "Pre-workout / BCAA", price: "300 FDJ" },
];

// ── Component ────────────────────────────────────────────────────────
export default function Pricing() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const [gender, setGender] = useState<Gender>("homme");
  const [period, setPeriod] = useState<Period>("mensuel");

  return (
    <section id="tarifs" ref={ref} className="relative py-28 bg-[#0A0A0A] overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gold/3 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ════════════════════════════════
            HEADER
        ════════════════════════════════ */}
        <div className={`text-center mb-20 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-gold text-xs font-bold tracking-[0.3em] uppercase mb-4 block">— Abonnements & Packs —</span>
          <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] tracking-wider text-white mb-5">
            NOS <span className="gold-text">TARIFS</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Formules individuelles ou packs tout-inclus — choisissez ce qui correspond à vos objectifs.
          </p>
          <div className="section-divider mx-auto mt-6" />
        </div>

        {/* ════════════════════════════════
            SECTION 1 — GYM & AÉROBIC
        ════════════════════════════════ */}
        <div className={`mb-24 transition-all duration-700 delay-100 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>

          {/* Section title */}
          <div className="flex items-center gap-4 mb-10">
            <div className="flex-1 h-px bg-white/5" />
            <div className="flex items-center gap-3">
              <Flame className="w-5 h-5 text-gold" />
              <span className="font-display text-2xl tracking-widest text-white">GYM & AÉROBIC</span>
            </div>
            <div className="flex-1 h-px bg-white/5" />
          </div>

          {/* Gender toggle */}
          <div className="flex justify-center mb-6">
            <div className="inline-flex bg-dark-200 border border-white/10 rounded-full p-1 gap-1">
              {(["homme", "femme"] as Gender[]).map((g) => (
                <button
                  key={g}
                  onClick={() => setGender(g)}
                  className={`px-6 py-2.5 rounded-full text-sm font-bold tracking-wider uppercase transition-all duration-300 ${
                    gender === g ? "bg-gold text-black shadow-lg" : "text-white/50 hover:text-white"
                  }`}
                >
                  {g === "homme" ? "♂ Homme" : "♀ Femme"}
                </button>
              ))}
            </div>
          </div>

          {/* Period tabs */}
          <div className="flex justify-center mb-10">
            <div className="inline-flex flex-wrap justify-center gap-2 bg-dark-200 border border-white/8 rounded-2xl p-2">
              {(Object.keys(periodLabels) as Period[]).map((p) => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`relative px-4 py-2 rounded-xl text-sm font-bold tracking-wider transition-all duration-300 ${
                    period === p ? "bg-gold text-black shadow-lg" : "text-white/50 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {periodLabels[p]}
                  {savings[p] && period === p && (
                    <span className="absolute -top-2.5 -right-1 bg-green-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold whitespace-nowrap">
                      {savings[p]}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Pricing card + comparison table */}
          <div className="grid lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Main card */}
            <div className="relative rounded-2xl border border-gold bg-gradient-to-b from-gold/10 to-dark-200 overflow-hidden border-glow-animate shadow-2xl shadow-gold/20">
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent" />
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-gold/70 text-xs tracking-[0.25em] uppercase font-bold mb-1">Gym & Aérobic</p>
                    <h4 className="font-display text-2xl text-white tracking-wider">
                      {gender === "homme" ? "ABONNEMENT HOMME" : "ABONNEMENT FEMME"}
                    </h4>
                  </div>
                  <span className="bg-gold/20 border border-gold/40 text-gold text-xs font-bold px-3 py-1.5 rounded-full tracking-wider uppercase">
                    {periodLabels[period]}
                  </span>
                </div>

                <div className="flex items-end gap-3 mb-1">
                  <span className="font-display text-6xl gold-shimmer leading-none">
                    {gymPrices[gender][period].toLocaleString("fr-FR")}
                  </span>
                  <div className="pb-2">
                    <div className="text-white font-bold">FDJ</div>
                    <div className="text-white/40 text-xs">{periodDuration[period]}</div>
                  </div>
                </div>
                {savings[period] && (
                  <p className="text-green-400 text-sm font-medium mb-6">{savings[period]}</p>
                )}

                <div className="h-px bg-gold/15 my-6" />

                <ul className="space-y-3 mb-8">
                  {gymFeatures.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <Check className="w-4 h-4 text-gold flex-shrink-0" />
                      <span className="text-white/70 text-sm">{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="https://wa.me/25377000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full py-4 rounded-xl text-sm font-bold tracking-widest uppercase text-center block"
                >
                  S'abonner maintenant
                </a>
              </div>
            </div>

            {/* Comparison table */}
            <div className="bg-dark-200 border border-white/8 rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <p className="text-white/40 text-xs tracking-wider uppercase font-bold mb-4">
                  Tous les tarifs {gender === "homme" ? "Homme" : "Femme"}
                </p>
                <div className="space-y-2">
                  {(Object.keys(periodLabels) as Period[]).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPeriod(p)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group ${
                        period === p
                          ? "bg-gold/10 border border-gold/30"
                          : "hover:bg-white/3 border border-transparent hover:border-white/8"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {period === p && <span className="w-1.5 h-1.5 rounded-full bg-gold" />}
                        <span className={`text-sm font-semibold ${period === p ? "text-gold" : "text-white/50 group-hover:text-white"}`}>
                          {periodLabels[p]}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className={`text-sm font-bold ${period === p ? "text-gold" : "text-white/60 group-hover:text-white"}`}>
                          {gymPrices[gender][p].toLocaleString("fr-FR")} FDJ
                        </span>
                        {savings[p] && (
                          <div className="text-green-400 text-[10px] font-medium">{savings[p]}</div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-6 pt-5 border-t border-white/5">
                <p className="text-white/30 text-xs text-center">
                  Mêmes accès quelle que soit la durée choisie
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ════════════════════════════════
            SECTION 2 — NOS PACKS
        ════════════════════════════════ */}
        <div className={`mb-24 transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>

          {/* Section title */}
          <div className="flex items-center gap-4 mb-4">
            <div className="flex-1 h-px bg-white/5" />
            <div className="flex items-center gap-3">
              <Star className="w-5 h-5 text-gold" />
              <span className="font-display text-2xl tracking-widest text-white">NOS PACKS</span>
            </div>
            <div className="flex-1 h-px bg-white/5" />
          </div>
          <p className="text-center text-white/40 text-sm mb-10 max-w-lg mx-auto">
            Packs tout-inclus avec parking, sécurité biométrique et économies allant jusqu'à 17 000 FDJ/mois.
          </p>

          {/* Gender toggle for packs */}
          <div className="flex justify-center mb-10">
            <div className="inline-flex bg-dark-200 border border-white/10 rounded-full p-1 gap-1">
              {(["homme", "femme"] as Gender[]).map((g) => (
                <button
                  key={g}
                  onClick={() => setGender(g)}
                  className={`px-6 py-2.5 rounded-full text-sm font-bold tracking-wider uppercase transition-all duration-300 ${
                    gender === g ? "bg-gold text-black shadow-lg" : "text-white/50 hover:text-white"
                  }`}
                >
                  {g === "homme" ? "♂ Homme" : "♀ Femme"}
                </button>
              ))}
            </div>
          </div>

          {/* Pack cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {packs.map(({ id, icon: Icon, name, tagline, prices, period: prd, badge, highlighted, savings: packSavings, features, extras }, idx) => (
              <div
                key={id}
                className={`relative rounded-2xl border overflow-hidden flex flex-col transition-all duration-700 ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                } ${
                  highlighted
                    ? "border-gold bg-gradient-to-b from-gold/10 to-dark-200 border-glow-animate shadow-2xl shadow-gold/20 md:scale-105"
                    : "border-white/8 bg-dark-200 hover:border-gold/40 card-hover"
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                {/* Top accent */}
                {highlighted && (
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent" />
                )}

                {/* Badge */}
                {badge && (
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase ${highlighted ? "bg-gold text-black" : "bg-white/10 text-white/70"}`}>
                      {badge}
                    </span>
                  </div>
                )}

                <div className="p-6 flex flex-col flex-1">
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${highlighted ? "bg-gold/20 border border-gold/40" : "bg-white/5 border border-white/10"}`}>
                    <Icon className={`w-6 h-6 ${highlighted ? "text-gold" : "text-white/60"}`} />
                  </div>

                  {/* Name */}
                  <p className="text-white/40 text-xs tracking-wider uppercase mb-1">{tagline}</p>
                  <h3 className="font-display text-3xl tracking-widest text-white mb-5">{name}</h3>

                  {/* Price */}
                  <div className="mb-1">
                    <div className="flex items-end gap-2">
                      <span className={`font-display text-5xl leading-none ${highlighted ? "gold-shimmer" : "text-white"}`}>
                        {prices[gender].toLocaleString("fr-FR")}
                      </span>
                      <div className="pb-1">
                        <div className="text-white/60 font-bold text-sm">FDJ</div>
                        <div className="text-white/30 text-xs">{prd}</div>
                      </div>
                    </div>
                  </div>
                  {packSavings && (
                    <p className="text-green-400 text-xs font-semibold mb-5">{packSavings[gender]}</p>
                  )}

                  <div className={`h-px my-5 ${highlighted ? "bg-gold/15" : "bg-white/5"}`} />

                  {/* Features */}
                  <ul className="space-y-3 flex-1">
                    {features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <Check className={`w-4 h-4 flex-shrink-0 mt-0.5 ${highlighted ? "text-gold" : "text-white/40"}`} />
                        <span className="text-white/70 text-sm">{f}</span>
                      </li>
                    ))}
                    {extras.map((e) => (
                      <li key={e} className="flex items-start gap-2.5">
                        <Star className="w-4 h-4 flex-shrink-0 mt-0.5 text-gold" />
                        <span className="text-gold/80 text-sm font-semibold">{e}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <a
                    href="https://wa.me/25377000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-8 w-full py-3.5 rounded-xl text-sm font-bold tracking-wider uppercase text-center block transition-all duration-300 ${
                      highlighted
                        ? "btn-gold"
                        : "border border-white/15 text-white/60 hover:border-gold/50 hover:text-gold hover:bg-gold/5"
                    }`}
                  >
                    Choisir ce pack
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ════════════════════════════════
            SECTION 3 — SERVICES PREMIUM
        ════════════════════════════════ */}
        <div className={`mb-20 transition-all duration-700 delay-300 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-center gap-4 mb-10">
            <div className="flex-1 h-px bg-white/5" />
            <div className="flex items-center gap-3">
              <Crown className="w-5 h-5 text-gold" />
              <span className="font-display text-2xl tracking-widest text-white">SERVICES PREMIUM</span>
            </div>
            <div className="flex-1 h-px bg-white/5" />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {premiumServices.map(({ title, emoji, items }) => (
              <div key={title} className="card-hover bg-dark-200 border border-white/8 rounded-2xl p-6 hover:border-gold/30 transition-all duration-300">
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-2xl">{emoji}</span>
                  <h4 className="font-bold text-white text-lg tracking-wide">{title}</h4>
                </div>
                <ul className="space-y-4">
                  {items.map(({ label, sublabel, price }) => (
                    <li key={label} className="border-b border-white/5 pb-4 last:border-0 last:pb-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-white/80 text-sm font-medium">{label}</p>
                          <p className="text-white/30 text-xs mt-0.5">{sublabel}</p>
                        </div>
                        <span className="text-gold font-bold text-sm whitespace-nowrap">{price}</span>
                      </div>
                    </li>
                  ))}
                </ul>
                <a
                  href="https://wa.me/25377000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 w-full py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase text-center block border border-white/10 text-white/50 hover:border-gold/40 hover:text-gold hover:bg-gold/5 transition-all duration-300"
                >
                  Réserver
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* ════════════════════════════════
            SECTION 4 — BAR À PROTÉINES
        ════════════════════════════════ */}
        <div className={`transition-all duration-700 delay-400 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-center gap-4 mb-10">
            <div className="flex-1 h-px bg-white/5" />
            <span className="font-display text-2xl tracking-widest text-white">BAR À PROTÉINES & CAFÉ</span>
            <div className="flex-1 h-px bg-white/5" />
          </div>

          <div className="max-w-3xl mx-auto bg-dark-200 border border-white/8 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-white/2">
              <span className="text-white/40 text-xs tracking-[0.2em] uppercase font-bold">Produit</span>
              <span className="text-white/40 text-xs tracking-[0.2em] uppercase font-bold">Prix</span>
            </div>
            {barItems.map(({ label, price }, i) => (
              <div
                key={label}
                className={`flex items-center justify-between px-6 py-4 hover:bg-gold/3 transition-colors duration-200 ${i < barItems.length - 1 ? "border-b border-white/5" : ""}`}
              >
                <div className="flex items-center gap-3">
                  <Star className="w-3.5 h-3.5 text-gold/40 flex-shrink-0" />
                  <span className="text-white/70 text-sm">{label}</span>
                </div>
                <span className="text-gold font-bold text-sm">{price}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
