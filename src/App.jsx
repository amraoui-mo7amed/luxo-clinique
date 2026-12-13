import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Phone,
  MapPin,
  ArrowUpRight,
  Plus,
  Minus,
  X,
  CheckCircle2,
} from 'lucide-react';
import BrandLogo from './components/BrandLogo';
import InteractiveTool from './components/InteractiveTool';

gsap.registerPlugin(ScrollTrigger);

const PROTOCOLS = [
  {
    num: '01',
    title: 'Esthétique & Rajeunissement du Visage',
    desc: 'HydraFacial, peeling médical, injections d’acide hyaluronique & Botox, traitement du mélasma, de l’acné et des cicatrices.',
    details: 'Protocole personnalisé selon l’élasticité cutanée, sans éviction sociale prolongée.',
  },
  {
    num: '02',
    title: 'Thérapie Régénérative PRP',
    desc: 'Plasma riche en plaquettes pour l’éclat du visage, l’atténuation des cernes et la stimulation capillaire.',
    details: 'Bio-stimulation autologue 100% naturelle réalisée au cabinet par le Dr. Bouyoucef.',
  },
  {
    num: '03',
    title: 'Contouring Corporel & Nutrition',
    desc: 'Mésolipolyse localisée, prise en charge de la cellulite, accompagnement nutritionnel et gestion du poids.',
    details: 'Bilan métabolique complet et suivi nutritionnel médicalisé sur rendez-vous.',
  },
  {
    num: '04',
    title: 'Médecine Générale & Thérapies Douces',
    desc: 'Consultations de médecine générale, luxopuncture, acupuncture, auriculothérapie, médecine du sommeil et sevrage tabagique.',
    details: 'Approche globale du bien-être, du stress et de l’arrêt du tabac.',
  },
];

export default function App() {
  const rootRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [openIdx, setOpenIdx] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 550);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.luxo-title', {
        y: 36,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.45,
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
    }, 2000);
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-[#5E1D34] text-white">
      <AnimatePresence>
        {!loaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.6 } }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#471326]"
          >
            <BrandLogo />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Minimalist Couture Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#5E1D34]/85 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#"><BrandLogo /></a>
          <div className="flex items-center gap-6">
            <a href="tel:+213770593215" className="hidden sm:inline text-xs tracking-widest text-[#E8C5D0] hover:text-white">
              0770 59 32 15
            </a>
            <button
              onClick={() => setModalOpen(true)}
              className="rounded-full bg-white text-[#5E1D34] px-6 py-2.5 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#E8C5D0] transition-colors"
            >
              Consulter
            </button>
          </div>
        </div>
      </header>

      {/* Oversized Editorial Hero */}
      <section className="py-24 px-6 border-b border-white/10">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8">
            <div className="luxo-title text-xs uppercase tracking-[0.28em] text-[#E8C5D0] mb-6">
              Dr. Mehdi Bouyoucef · Belle Vue, Constantine
            </div>
            <h1 className="luxo-title font-display text-6xl sm:text-8xl leading-[0.95] text-white">
              Médecine <span className="italic text-[#E8C5D0]">esthétique</span>
              <br />
              &amp; équilibre global.
            </h1>
            <div className="luxo-title mt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-8">
              <p className="text-white/80 max-w-lg leading-relaxed">
                Soins dermatologiques non invasifs, thérapie régénérative PRP, nutrition et
                luxopuncture sur rendez-vous au 45 rue Diabaoui Hadda.
              </p>
              <button
                onClick={() => setModalOpen(true)}
                className="rounded-full bg-white text-[#5E1D34] px-8 py-4 text-sm font-semibold hover:bg-[#E8C5D0] transition-colors shrink-0"
              >
                Réserver une séance
              </button>
            </div>
          </div>
          <div className="lg:col-span-4 flex justify-center">
            <img
              src="/logo.jpg"
              alt="Logo officiel Luxo Clinique"
              className="w-64 h-64 rounded-[2rem] object-cover border-2 border-[#E8C5D0]/40 shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Interactive Accordion Lookbook */}
      <section id="protocoles" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-xs uppercase tracking-[0.25em] text-[#E8C5D0] mb-8">
            Carte des Protocoles
          </div>
          <div className="divide-y divide-white/15 border-y border-white/15">
            {PROTOCOLS.map((p, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={p.num} className="py-6">
                  <button
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-6 text-left group"
                  >
                    <div className="flex items-baseline gap-6">
                      <span className="font-mono text-xs text-[#E8C5D0]">{p.num}</span>
                      <span className="font-display text-2xl sm:text-4xl text-white group-hover:text-[#E8C5D0] transition-colors">
                        {p.title}
                      </span>
                    </div>
                    <span className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center shrink-0 text-[#E8C5D0]">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-5 pl-10 sm:pl-12 pr-4 space-y-2 text-sm text-white/85 max-w-3xl">
                          <p>{p.desc}</p>
                          <p className="text-[#E8C5D0] text-xs">{p.details}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <InteractiveTool onBook={() => setModalOpen(true)} />

      {/* Centered Dr. Bouyoucef Card */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-4xl mx-auto rounded-[2.5rem] border border-[#E8C5D0]/30 bg-[#471326] p-10 text-center">
          <div className="text-xs uppercase tracking-[0.25em] text-[#E8C5D0]">
            Consultations sur Rendez-vous
          </div>
          <h2 className="font-display text-4xl text-white mt-3">Luxo Clinique — Constantine</h2>
          <p className="mt-4 text-sm text-white/80 inline-flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#E8C5D0]" />
            45, rue Diabaoui Hadda, Belle Vue, Constantine
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="tel:+213770593215"
              className="rounded-full bg-white text-[#5E1D34] px-7 py-3.5 text-sm font-semibold inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              +213 770 59 32 15
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Luxo+Clinique+Constantine"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/25 px-7 py-3.5 text-sm inline-flex items-center gap-2"
            >
              Google Maps <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-white/10 text-xs text-white/60 text-center">
        © {new Date().getFullYear()} Luxo Clinique — Dr. Mehdi Bouyoucef, Constantine.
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
              className="bg-[#471326] border border-[#E8C5D0]/30 rounded-3xl max-w-lg w-full p-8 relative"
            >
              <button onClick={() => setModalOpen(false)} className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                <X className="w-4 h-4" />
              </button>
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#E8C5D0] mx-auto mb-4" />
                  <h3 className="font-display text-3xl text-white">Demande envoyée</h3>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-display text-3xl text-white">Prendre Rendez-vous</h3>
                  <select className="w-full rounded-xl bg-[#5E1D34] border border-white/20 px-4 py-3 text-sm text-white">
                    {PROTOCOLS.map((p) => <option key={p.num}>{p.title}</option>)}
                  </select>
                  <input required type="text" placeholder="Nom complet" className="w-full rounded-xl bg-[#5E1D34] border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/50" />
                  <input required type="tel" placeholder="Téléphone" className="w-full rounded-xl bg-[#5E1D34] border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/50" />
                  <button type="submit" className="w-full rounded-full bg-white text-[#5E1D34] py-3.5 text-sm font-semibold">
                    Confirmer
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
