import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Phone,
  MapPin,
  ArrowUpRight,
  Sparkles,
  Droplets,
  HeartHandshake,
  Feather,
  X,
  CheckCircle2,
} from 'lucide-react';
import InteractiveTool from './components/InteractiveTool';

gsap.registerPlugin(ScrollTrigger);

const PROTOCOLS = [
  {
    num: '01',
    title: 'Esthétique & Rajeunissement du Visage',
    desc: 'HydraFacial, peeling médical, injections d’acide hyaluronique & Botox, traitement du mélasma, de l’acné et des cicatrices.',
    icon: Sparkles,
  },
  {
    num: '02',
    title: 'Thérapie Régénérative PRP',
    desc: 'Plasma riche en plaquettes pour l’éclat du visage, l’atténuation des cernes et la stimulation capillaire.',
    icon: Droplets,
  },
  {
    num: '03',
    title: 'Contouring Corporel & Nutrition',
    desc: 'Mésolipolyse localisée, prise en charge de la cellulite, accompagnement nutritionnel et gestion du poids.',
    icon: Feather,
  },
  {
    num: '04',
    title: 'Médecine Générale & Thérapies Douces',
    desc: 'Consultations de médecine générale, luxopuncture, acupuncture, auriculothérapie, médecine du sommeil et sevrage tabagique.',
    icon: HeartHandshake,
  },
];

export default function App() {
  const rootRef = useRef(null);
  const scrollProgress = useRef(0);
  const [loaded, setLoaded] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          scrollProgress.current = self.progress;
        },
      });

      gsap.from('.luxo-hero', {
        y: 38,
        opacity: 0,
        duration: 1.05,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.5,
      });

      gsap.utils.toArray('.protocol-card').forEach((card, i) => {
        gsap.from(card, {
          y: 35,
          opacity: 0,
          duration: 0.85,
          delay: i * 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setModalOpen(false);
    }, 2200);
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-[#110B14] text-[#F6EFEA]">
      <AnimatePresence>
        {!loaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.65 } }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B060D]"
          >
            <span className="font-display italic text-4xl sm:text-5xl text-[#E2B49A]">
              Luxo Clinique
            </span>
            <span className="mt-3 text-[11px] uppercase tracking-[0.35em] text-[#F6EFEA]/60">
              Dr. Mehdi Bouyoucef · Constantine
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#110B14]/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex flex-col">
            <span className="font-display text-2xl tracking-wide text-[#F6EFEA]">
              Luxo Clinique
            </span>
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#E2B49A]">
              Constantine · Belle Vue
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.18em] text-[#F6EFEA]/70">
            <a href="#protocoles" className="hover:text-[#E2B49A] transition-colors">
              Protocoles
            </a>
            <a href="#praticien" className="hover:text-[#E2B49A] transition-colors">
              Dr. Bouyoucef
            </a>
            <a href="#contact" className="hover:text-[#E2B49A] transition-colors">
              Rendez-vous
            </a>
          </nav>

          <button
            onClick={() => setModalOpen(true)}
            className="rounded-full bg-[#E2B49A] text-[#110B14] px-6 py-2.5 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#F6EFEA] transition-colors"
          >
            Consulter
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,rgba(226,180,154,0.12),transparent_55%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto w-full px-6 py-16 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 z-10">
            <div className="luxo-hero inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#E2B49A] mb-7">
              <span className="w-8 h-[1px] bg-[#E2B49A]" />
              Belle Vue · Constantine
            </div>

            <h1 className="luxo-hero font-display text-5xl sm:text-6xl lg:text-[4.6rem] leading-[1.04] text-[#F6EFEA]">
              Médecine esthétique &amp;{' '}
              <span className="italic text-[#E2B49A]">équilibre</span> global.
            </h1>

            <p className="luxo-hero mt-6 text-base sm:text-lg text-[#F6EFEA]/70 max-w-lg leading-relaxed">
              Dirigée par le <strong className="text-white font-medium">Dr. Mehdi Bouyoucef</strong>,
              Luxo Clinique allie soins dermatologiques non invasifs, médecine régénérative PRP
              et thérapies complémentaires sur rendez-vous.
            </p>

            <div className="luxo-hero mt-10 flex flex-wrap gap-4">
              <button
                onClick={() => setModalOpen(true)}
                className="rounded-full bg-[#E2B49A] text-[#110B14] px-8 py-4 text-sm font-semibold hover:bg-[#F6EFEA] transition-colors"
              >
                Réserver une consultation
              </button>
              <a
                href="tel:+213770593215"
                className="rounded-full border border-white/20 px-8 py-4 text-sm font-medium text-[#F6EFEA] hover:border-[#E2B49A] hover:text-[#E2B49A] transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                0770 59 32 15
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 luxo-hero">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.6 }}
              className="rounded-[2.25rem] bg-[#19111D] border border-[#E2B49A]/25 p-8 sm:p-10 relative overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.24em] text-[#E2B49A]">
                    Médecine Esthétique
                  </span>
                  <div className="font-display italic text-3xl text-white mt-1">
                    Dr. Mehdi Bouyoucef
                  </div>
                </div>
                <Sparkles className="w-7 h-7 text-[#E2B49A]" />
              </div>

              <div className="mt-6 space-y-3">
                {[
                  'HydraFacial, Peeling & Rajeunissement',
                  'Thérapie Régénérative PRP (Visage & Cheveux)',
                  'Contouring Corporel & Nutrition',
                  'Luxopuncture, Acupuncture & Sommeil',
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-2xl bg-[#110B14] border border-white/10 px-4 py-3.5 text-sm text-[#F6EFEA]"
                  >
                    <span>{item}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E2B49A]" />
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-[#F6EFEA]/60">
                <span>45 rue Diabaoui Hadda, Belle Vue</span>
                <a href="tel:+213770593215" className="text-[#E2B49A] font-semibold hover:text-white">
                  0770 59 32 15 →
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Protocols */}
      <section id="protocoles" className="py-24 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-[#E2B49A]">
              Soins Sur Mesure
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-white mt-3">
              Esthétique, Nutrition &amp; Bien-être
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {PROTOCOLS.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.num}
                  className="protocol-card rounded-3xl bg-[#19111D] border border-white/10 p-8 sm:p-10 hover:border-[#E2B49A]/60 transition-colors"
                >
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-mono text-xs text-[#E2B49A]">{p.num}</span>
                    <Icon className="w-5 h-5 text-[#E2B49A]" />
                  </div>
                  <h3 className="font-display text-3xl text-white mb-3">{p.title}</h3>
                  <p className="text-sm text-[#F6EFEA]/70 leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <InteractiveTool onBook={() => setModalOpen(true)} />

      {/* Contact */}
      <section id="praticien" className="py-24 px-6 bg-[#160E1A]">
        <div id="contact" className="max-w-7xl mx-auto rounded-3xl border border-[#E2B49A]/25 bg-[#110B14] p-8 sm:p-14 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs uppercase tracking-[0.25em] text-[#E2B49A]">
              Consultations sur Rendez-vous
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-white mt-3">
              Dr. M. Bouyoucef · Belle Vue
            </h2>
            <div className="mt-6 space-y-3 text-sm text-[#F6EFEA]/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#E2B49A] shrink-0 mt-0.5" />
                <span>45, rue Diabaoui Hadda, Belle Vue, Constantine</span>
              </div>
              <a
                href="tel:+213770593215"
                className="flex items-center gap-3 hover:text-[#E2B49A] transition-colors"
              >
                <Phone className="w-5 h-5 text-[#E2B49A] shrink-0" />
                <span>+213 770 59 32 15</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <a
              href="tel:+213770593215"
              className="rounded-full bg-[#E2B49A] text-[#110B14] py-4 px-6 font-semibold text-center hover:bg-[#F6EFEA] transition-colors"
            >
              Appeler : 0770 59 32 15
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Luxo+Clinique+Constantine"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/20 py-4 px-6 text-center text-white hover:border-[#E2B49A] transition-colors inline-flex items-center justify-center gap-2"
            >
              <span>Localisation Google Maps</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-white/10 text-xs text-[#F6EFEA]/50">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between gap-4">
          <span>© {new Date().getFullYear()} Luxo Clinique — Dr. Mehdi Bouyoucef, Constantine.</span>
          <span>45, rue Diabaoui Hadda, Belle Vue</span>
        </div>
      </footer>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#19111D] border border-[#E2B49A]/30 rounded-3xl max-w-lg w-full p-8 relative"
            >
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white/10 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#E2B49A] mx-auto mb-4" />
                  <h3 className="font-display text-3xl text-white">Demande envoyée</h3>
                  <p className="mt-2 text-sm text-[#F6EFEA]/70">
                    Luxo Clinique vous recontactera pour confirmer votre créneau.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-display text-3xl text-white">Prendre Rendez-vous</h3>
                  <select className="w-full rounded-xl bg-[#110B14] border border-white/15 px-4 py-3 text-sm text-white">
                    {PROTOCOLS.map((p) => (
                      <option key={p.num}>{p.title}</option>
                    ))}
                  </select>
                  <input
                    required
                    type="text"
                    placeholder="Nom complet"
                    className="w-full rounded-xl bg-[#110B14] border border-white/15 px-4 py-3 text-sm text-white"
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Téléphone"
                    className="w-full rounded-xl bg-[#110B14] border border-white/15 px-4 py-3 text-sm text-white"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#E2B49A] text-[#110B14] py-3.5 text-sm font-semibold hover:bg-[#F6EFEA] transition-colors"
                  >
                    Confirmer la demande
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
