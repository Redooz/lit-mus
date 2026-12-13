export interface EcouteBudget {
  max: number;
  utilisees: number;
}

export function createListenBudget(max: number): EcouteBudget {
  return { max: Math.max(0, Math.floor(max)), utilisees: 0 };
}

export function listensLeft(budget: EcouteBudget): number {
  return Math.max(0, budget.max - budget.utilisees);
}

export function canListen(budget: EcouteBudget): boolean {
  return listensLeft(budget) > 0;
}

/** Consomme une écoute ; renvoie `null` si aucune écoute ne reste. */
export function consumeListen(budget: EcouteBudget): EcouteBudget | null {
  if (!canListen(budget)) {
    return null;
  }
  return { ...budget, utilisees: budget.utilisees + 1 };
}
