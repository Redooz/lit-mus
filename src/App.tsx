import { useEffect, useState } from 'react';
import { BookOpen, ClipboardCheck, Headphones, Sparkles } from 'lucide-react';
import { PratiquePanel } from './features/pratique/PratiquePanel';
import { hashForRoute, Route, routeFromHash } from './lib/router';
import { REPERTOIRE } from './data/repertoire';

const ONGLETS: { route: Route; label: string; icone: typeof Headphones }[] = [
  { route: 'pratique', label: 'Mode Pratique', icone: Headphones },
  { route: 'simulation', label: 'Mode Simulation', icone: ClipboardCheck },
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

function PanneauAVenir({ titre, description }: { titre: string; description: string }) {
  return (
    <section className="rounded-[2rem] border border-dashed border-ink/20 bg-card/60 p-10 text-center">
      <Sparkles className="mx-auto h-8 w-8 text-violet" aria-hidden />
      <h2 className="mt-3 font-display text-4xl leading-none text-ink">{titre}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-soft">{description}</p>
    </section>
  );
}

export default function App() {
  const route = useRoute();

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#contenu"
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
              Reconnais les œuvres de la playlist à l’oreille : l’œuvre, son époque et sa
              catégorie stylistique.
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

      <main id="contenu" className="mx-auto w-full max-w-3xl flex-1 px-5 pb-16 pt-8">
        {route === 'pratique' ? <PratiquePanel /> : null}
        {route === 'simulation' ? (
          <PanneauAVenir
            titre="Mode Simulation"
            description="Une épreuve chronométrée avec un nombre d’extraits limité, deux écoutes maximum par extrait et un bilan détaillé à la fin."
          />
        ) : null}
        {route === 'repertoire' ? (
          <PanneauAVenir
            titre="Répertoire"
            description="Les vingt œuvres du cours, leurs mini-fiches et une écoute libre, pour réviser tranquillement hors des exercices."
          />
        ) : null}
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
