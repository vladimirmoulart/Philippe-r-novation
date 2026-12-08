"use client";

import { useState } from "react";
import { Section } from "@/components/ui/section";

const urlCarte = "https://www.google.com/maps?q=Rochegude%2C%2026790%2C%20France&z=8&output=embed";

export function CarteZoneIntervention() {
  const [carteChargee, setCarteChargee] = useState(false);

  return (
    <Section className="bg-surface-muted">
      <div className="mb-10 max-w-3xl">
        <p className="mb-3 text-sm font-extrabold text-brand">Zone d’intervention</p>
        <h2 className="mb-4 tracking-[-0.025em]">Un artisan basé à Rochegude</h2>
        <p className="text-lg text-ink-muted">Philippe Rénovation intervient dans les communes indiquées autour de Rochegude, en Drôme, dans le Gard, le Vaucluse, l’Ardèche et les Bouches-du-Rhône.</p>
      </div>

      <div className="overflow-hidden rounded-card border border-border bg-surface shadow-raised">
        {carteChargee ? (
          <iframe
            title="Carte de la zone d’intervention autour de Rochegude"
            src={urlCarte}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            sandbox="allow-scripts allow-popups"
            className="h-[32rem] w-full border-0"
            allowFullScreen
          />
        ) : (
          <div className="relative grid min-h-[32rem] place-items-center overflow-hidden bg-surface-dark px-6 py-12 text-center text-ink-inverse">
            <div className="absolute inset-0 opacity-20" aria-hidden="true" style={{ backgroundImage: "linear-gradient(var(--color-ink-inverse) 1px, transparent 1px), linear-gradient(90deg, var(--color-ink-inverse) 1px, transparent 1px)", backgroundSize: "3rem 3rem" }} />
            <div className="absolute left-[18%] top-[24%] h-40 w-40 rounded-full border border-brand/60 bg-brand/10" aria-hidden="true" />
            <div className="absolute bottom-[14%] right-[16%] h-56 w-56 rounded-full border border-ink-inverse/20" aria-hidden="true" />
            <div className="relative z-10 max-w-xl">
              <span className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-full bg-brand text-2xl text-on-brand shadow-raised" aria-hidden="true">⌖</span>
              <p className="font-display text-2xl font-extrabold">Rochegude et les communes alentour</p>
              <p className="mt-3 text-ink-inverse/75">La carte Google n’est chargée qu’après votre accord afin d’éviter toute connexion à un service tiers avant votre action.</p>
              <button
                type="button"
                onClick={() => setCarteChargee(true)}
                className="mt-7 min-h-12 rounded-button bg-brand px-6 py-3 font-bold text-on-brand transition-colors hover:bg-brand-hover"
              >
                Afficher la carte interactive
              </button>
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}
