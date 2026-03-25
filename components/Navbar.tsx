"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";

const navLinks = [
  { href: "#accueil", label: "Accueil" },
  { href: "#programmes", label: "Programmes" },
  { href: "#equipements", label: "Équipements" },
  { href: "#tarifs", label: "Tarifs" },
  { href: "#bientot", label: "Bientôt" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("accueil");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-black/95 backdrop-blur-md border-b border-gold/20 py-3 shadow-2xl shadow-black/50"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick("#accueil")}
            className="flex items-center group"
          >
            <Image
              src="/logobg.png"
              alt="Olympus Gym & Fitness"
              width={140}
              height={56}
              className="h-12 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
              priority
            />
          </button>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className={`text-sm font-medium tracking-wider uppercase transition-all duration-300 relative group ${
                      isActive ? "text-gold" : "text-white/70 hover:text-white"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-0.5 bg-gold transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://wa.me/25377000000"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold px-5 py-2.5 rounded-full text-sm font-bold tracking-wider uppercase"
            >
              S'inscrire
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white/80 hover:text-gold transition-colors p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-black/98 backdrop-blur-xl flex flex-col pt-20 px-6 mobile-menu-enter">
          <div className="flex justify-center mb-8">
            <Image src="/logobg.png" alt="Olympus" width={120} height={48} className="h-14 w-auto object-contain" />
          </div>
          <ul className="flex flex-col gap-2">
            {navLinks.map((link, i) => (
              <li
                key={link.href}
                style={{ animationDelay: `${i * 0.08}s` }}
                className="animate-fadeInUp"
              >
                <button
                  onClick={() => handleNavClick(link.href)}
                  className="w-full text-left py-4 px-4 text-2xl font-display tracking-widest text-white/80 hover:text-gold border-b border-white/5 hover:border-gold/30 transition-all duration-200 uppercase"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <a
              href="https://wa.me/25377000000"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="btn-gold w-full py-4 rounded-xl text-lg font-bold tracking-wider uppercase text-center block"
            >
              S'inscrire maintenant
            </a>
          </div>
        </div>
      )}
    </>
  );
}
