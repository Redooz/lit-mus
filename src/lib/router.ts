export type Route = 'pratique' | 'simulation' | 'theorie' | 'repertoire';

export const ROUTES: readonly Route[] = ['pratique', 'simulation', 'theorie', 'repertoire'];

export const ROUTE_PAR_DEFAUT: Route = 'pratique';

export function routeFromHash(hash: string): Route {
  if (!hash.startsWith('#/')) {
    return ROUTE_PAR_DEFAUT;
  }
  const candidat = hash.slice(2).trim();
  return (ROUTES as readonly string[]).includes(candidat) ? (candidat as Route) : ROUTE_PAR_DEFAUT;
}

export function hashForRoute(route: Route): string {
  return `#/${route}`;
}
