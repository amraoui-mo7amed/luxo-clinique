import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Check, Phone } from 'lucide-react';

const CONCERNS = [
  {
    id: 'eclat',
    label: 'Teint terne, pores dilatés ou acné',
    protocol: 'HydraFacial & Peeling Médical',
    cadence: 'Séance de 45 min · Sans éviction sociale',
    benefits: [
      'Nettoyage profond, exfoliation douce et hydratation intense',
      'Atténuation des imperfections, cicatrices et taches pigmentaires',
      'Protocole personnalisé selon votre phototype par le Dr. Bouyoucef',
    ],
  },
  {
    id: 'prp',
    label: 'Cernes, perte d’éclat ou chute de cheveux',
    protocol: 'Thérapie Régénérative PRP',
    cadence: 'Cure de 3 séances espacées d’un mois',
    benefits: [
      'Bio-stimulation naturelle par plasma riche en plaquettes',
      'Densification capillaire et régénération du contour des yeux',
      'Acte médical 100% biocompatible sans corps étranger',
    ],
  },
  {
    id: 'rides',
    label: 'Rides d’expression ou perte de volume',
    protocol: 'Injections Esthétiques (Botox & Acide Hyaluronique)',
    cadence: 'Résultat naturel et immédiat',
    benefits: [
      'Lissage ciblé du haut du visage et restauration des volumes',
      'Approche harmonieuse respectant l’expressivité naturelle',
      'Suivi médical post-acte inclus',
    ],
  },
  {
    id: 'bienetre',
    label: 'Gestion du poids, stress, sommeil ou tabac',
    protocol: 'Luxopuncture, Nutrition & Mésolipolyse',
    cadence: 'Accompagnement global sur mesure',
    benefits: [
      'Rééquilibrage par luxopuncture, acupuncture ou auriculothérapie',
      'Prise en charge de la silhouette et suivi nutritionnel médicalisé',
      'Aide au sevrage tabagique et troubles du sommeil',
    ],
  },
];

export default function InteractiveTool({ onBook }) {
  const [selected, setSelected] = useState(CONCERNS[0]);

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto rounded-[2.25rem] bg-[#19111D] border border-[#E2B49A]/25 p-8 sm:p-12">
        <div className="max-w-2xl mb-10">
          <span className="text-xs uppercase tracking-[0.25em] text-[#E2B49A]">
            Diagnostic Beauté &amp; Bien-être
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-white mt-2">
            Trouvez le protocole adapté à votre besoin
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-3">
            {CONCERNS.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelected(c)}
                className={`w-full text-left rounded-2xl p-4 border transition-colors ${
                  selected.id === c.id
                    ? 'border-[#E2B49A] bg-[#E2B49A]/15 text-white'
                    : 'border-white/10 bg-[#110B14] text-[#F6EFEA]/75 hover:border-white/25'
                }`}
              >
                <div className="text-sm font-medium">{c.label}</div>
                <div className="text-xs text-[#E2B49A] mt-1">{c.protocol}</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="rounded-3xl bg-[#110B14] border border-white/10 p-7 sm:p-8"
              >
                <div className="flex items-center justify-between pb-5 border-b border-white/10">
                  <div>
                    <div className="text-xs uppercase tracking-widest text-[#E2B49A]">
                      {selected.cadence}
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl text-white mt-1">
                      {selected.protocol}
                    </h3>
                  </div>
                  <Sparkles className="w-6 h-6 text-[#E2B49A]" />
                </div>

                <div className="mt-6 space-y-3">
                  {selected.benefits.map((b) => (
                    <div key={b} className="flex items-start gap-3 text-sm text-[#F6EFEA]/85">
                      <Check className="w-4 h-4 text-[#E2B49A] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href="tel:+213770593215"
                    className="text-sm text-[#E2B49A] hover:text-white inline-flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    0770 59 32 15
                  </a>
                  <button
                    onClick={onBook}
                    className="rounded-full bg-[#E2B49A] text-[#110B14] px-6 py-2.5 text-xs uppercase tracking-wider font-semibold hover:bg-white transition-colors"
                  >
                    Demander ce protocole
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
