"use client";

import { useInView } from "react-intersection-observer";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    label: "Adresse",
    value: "Waafi Résidence, Gabode, Djibouti",
    link: "https://maps.google.com/?q=Gabode+Djibouti",
  },
  {
    icon: Phone,
    label: "Téléphone / WhatsApp",
    value: "+253 77 00 00 00",
    link: "https://wa.me/25377000000",
  },
  {
    icon: Mail,
    label: "Email",
    value: "contact@olympusgym.dj",
    link: "mailto:contact@olympusgym.dj",
  },
  {
    icon: Clock,
    label: "Horaires",
    value: "Ouvert 24h/24, 7j/7",
    link: null,
  },
];

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate async send
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-28 bg-[#0D0D0D] overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/4 rounded-full blur-3xl" />
        <div className="absolute top-1/4 left-0 w-64 h-64 bg-gold/3 rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-gold text-xs font-bold tracking-[0.3em] uppercase mb-4 block">
            — Nous Contacter —
          </span>
          <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] tracking-wider text-white mb-5">
            REJOINS <span className="gold-text">L'ÉLITE</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Une question ? Prêt à commencer ? Contacte-nous et notre équipe te
            répond rapidement.
          </p>
          <div className="section-divider mx-auto mt-6" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left — Info */}
          <div
            className={`transition-all duration-700 ${
              inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <h3 className="font-display text-2xl text-white tracking-wider mb-8">
              VIENS NOUS RENDRE VISITE
            </h3>

            <div className="space-y-5 mb-10">
              {contactInfo.map(({ icon: Icon, label, value, link }) => (
                <div key={label} className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-all duration-300">
                    <Icon className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs tracking-wider uppercase mb-0.5">{label}</p>
                    {link ? (
                      <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/80 hover:text-gold transition-colors duration-200 text-sm font-medium"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-white/80 text-sm font-medium">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="relative rounded-2xl overflow-hidden border border-white/8 aspect-video">
              <div className="absolute inset-0 bg-gradient-to-br from-dark-200 to-dark-300 flex flex-col items-center justify-center gap-3">
                <MapPin className="w-10 h-10 text-gold/50" />
                <p className="text-white/30 text-sm">Waafi Résidence, Gabode</p>
                <p className="text-white/20 text-xs">Djibouti</p>
                <a
                  href="https://maps.google.com/?q=Gabode+Djibouti"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 btn-outline px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase"
                >
                  Ouvrir dans Maps
                </a>
              </div>
              {/* Corner frames */}
              <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-gold/30" />
              <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-gold/30" />
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/25377000000"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex items-center gap-3 bg-[#25D366]/10 border border-[#25D366]/30 rounded-xl px-5 py-4 hover:bg-[#25D366]/20 transition-all duration-300 group"
            >
              <div className="w-10 h-10 bg-[#25D366] rounded-full flex items-center justify-center flex-shrink-0">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <div>
                <p className="text-white font-bold text-sm group-hover:text-[#25D366] transition-colors duration-200">
                  Discuter sur WhatsApp
                </p>
                <p className="text-white/40 text-xs">Réponse rapide garantie</p>
              </div>
            </a>
          </div>

          {/* Right — Form */}
          <div
            className={`transition-all duration-700 delay-200 ${
              inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <div className="bg-dark-200 border border-white/8 rounded-2xl p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center mb-5">
                    <CheckCircle className="w-8 h-8 text-gold" />
                  </div>
                  <h4 className="font-display text-2xl text-white tracking-wider mb-3">
                    MESSAGE ENVOYÉ !
                  </h4>
                  <p className="text-white/50 text-sm max-w-xs">
                    Nous t'avons bien reçu. Notre équipe te contactera dans les plus
                    brefs délais.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 btn-outline px-6 py-2.5 rounded-full text-sm font-bold tracking-wider uppercase"
                  >
                    Nouveau message
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="font-display text-2xl text-white tracking-wider mb-2">
                    ENVOYER UN MESSAGE
                  </h3>
                  <p className="text-white/40 text-sm mb-8">
                    Remplis le formulaire et nous te répondrons rapidement.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name + Phone */}
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="text-white/50 text-xs tracking-wider uppercase block mb-2">
                          Prénom & Nom *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Mohamed Ali"
                          className="w-full bg-dark-300 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/20 focus:border-gold/50 focus:outline-none focus:bg-dark-400 transition-all duration-200"
                        />
                      </div>
                      <div>
                        <label className="text-white/50 text-xs tracking-wider uppercase block mb-2">
                          Téléphone
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+253 77 ..."
                          className="w-full bg-dark-300 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/20 focus:border-gold/50 focus:outline-none focus:bg-dark-400 transition-all duration-200"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="text-white/50 text-xs tracking-wider uppercase block mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="ton@email.com"
                        className="w-full bg-dark-300 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/20 focus:border-gold/50 focus:outline-none focus:bg-dark-400 transition-all duration-200"
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label className="text-white/50 text-xs tracking-wider uppercase block mb-2">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        required
                        value={form.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Quel abonnement m'intéresse ? J'aimerais..."
                        className="w-full bg-dark-300 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/20 focus:border-gold/50 focus:outline-none focus:bg-dark-400 transition-all duration-200 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-gold w-full py-4 rounded-xl text-sm font-bold tracking-widest uppercase flex items-center justify-center gap-2 disabled:opacity-70"
                    >
                      {loading ? (
                        <>
                          <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                          Envoi en cours...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Envoyer le message
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
