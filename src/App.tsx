import { useEffect, useRef, useState } from 'react';
import { BookOpen, ClipboardCheck, GraduationCap, Headphones } from 'lucide-react';
import { PratiquePanel } from './features/pratique/PratiquePanel';
import { SimulationPanel } from './features/simulation/SimulationPanel';
import { TheoriePanel } from './features/theorie/TheoriePanel';
import { RepertoirePanel } from './features/repertoire/RepertoirePanel';
import { hashForRoute, Route, routeFromHash } from './lib/router';
import { REPERTOIRE } from './data/repertoire';

const ONGLETS: { route: Route; label: string; icone: typeof Headphones }[] = [
  { route: 'pratique', label: 'Mode Pratique', icone: Headphones },
  { route: 'simulation', label: 'Mode Simulation', icone: ClipboardCheck },
  { route: 'theorie', label: 'Théorie', icone: GraduationCap },
  { route: 'repertoire', label: 'Répertoire', icone: BookOpen },
];

function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => routeFromHash(window.location.hash));

  useEffect(() => {
    const surChangement = () => {
      const hash = window.location.hash;
      if (hash === '' || hash.startsWith('#/')) {
        setRoute(routeFromHash(hash));
      }
    };
    window.addEventListener('hashchange', surChangement);
    return () => window.removeEventListener('hashchange', surChangement);
  }, []);

  return route;
}

export default function App() {
  const route = useRoute();
  const contenuRef = useRef<HTMLElement>(null);

  function allerAuContenu(event: React.MouseEvent<HTMLAnchorElement>) {
    const cible = contenuRef.current;
    if (!cible) {
      return;
    }
    event.preventDefault();
    cible.focus();
    cible.scrollIntoView({ block: 'start' });
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#contenu"
        onClick={allerAuContenu}
        className="sr-only rounded-full bg-ink px-4 py-2 text-paper focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50"
      >
        Aller au contenu
      </a>

      <header className="mx-auto w-full max-w-5xl px-5 pt-8 sm:pt-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-display text-2xl text-violet">Cours LM1 · A26</p>
            <h1 className="font-display text-5xl leading-[0.9] text-ink sm:text-6xl">
              Littérature musicale
            </h1>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-soft">
              Reconnais les œuvres à l’oreille, puis révise le guide d’examen : contextes,
              esthétiques et comparaisons.
            </p>
          </div>
          <p className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-card/70 px-4 py-2 text-xs font-bold uppercase tracking-wide text-ink-soft">
            <Headphones className="h-4 w-4 text-rose" aria-hidden />
            {REPERTOIRE.length} œuvres au programme
          </p>
        </div>

        <nav aria-label="Modes de révision" className="mt-7">
          <ul className="flex flex-wrap gap-2">
            {ONGLETS.map(({ route: cible, label, icone: Icone }) => {
              const actif = route === cible;
              return (
                <li key={cible}>
                  <a
                    href={hashForRoute(cible)}
                    aria-current={actif ? 'page' : undefined}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                      actif
                        ? 'bg-ink text-paper shadow-lg shadow-ink/20'
                        : 'border border-ink/10 bg-card/70 text-ink hover:bg-card'
                    }`}
                  >
                    <Icone className="h-4 w-4" aria-hidden />
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>

      <main
        ref={contenuRef}
        id="contenu"
        tabIndex={-1}
        className="mx-auto w-full max-w-3xl flex-1 px-5 pb-16 pt-8 focus:outline-none"
      >
        {route === 'pratique' ? <PratiquePanel /> : null}
        {route === 'simulation' ? <SimulationPanel /> : null}
        {route === 'theorie' ? <TheoriePanel /> : null}
        {route === 'repertoire' ? <RepertoirePanel /> : null}
      </main>

      <footer className="mx-auto w-full max-w-5xl px-5 pb-8">
        <p className="border-t border-ink/10 pt-4 text-xs text-ink-soft">
          Cours de Littérature musicale 1 · Révision personnelle · Les extraits sont lus depuis
          YouTube.
        </p>
      </footer>
    </div>
  );
}
