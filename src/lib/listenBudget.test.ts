import { describe, expect, it } from 'vitest';
import { canListen, consumeListen, createListenBudget, listensLeft } from './listenBudget';

describe('Budget d’écoutes d’un extrait', () => {
  it('démarre avec toutes les écoutes disponibles', () => {
    const budget = createListenBudget(2);
    expect(budget.utilisees).toBe(0);
    expect(listensLeft(budget)).toBe(2);
    expect(canListen(budget)).toBe(true);
  });

  it('consomme une écoute sans modifier le budget d’origine', () => {
    const budget = createListenBudget(2);
    const apres = consumeListen(budget);

    expect(budget.utilisees).toBe(0);
    expect(apres?.utilisees).toBe(1);
    expect(listensLeft(apres!)).toBe(1);
  });

  it('refuse toute écoute supplémentaire une fois le budget épuisé', () => {
    const epuise = { max: 1, utilisees: 1 };
    expect(canListen(epuise)).toBe(false);
    expect(consumeListen(epuise)).toBeNull();
    expect(consumeListen(createListenBudget(0))).toBeNull();
  });
});
