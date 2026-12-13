import { Check, X } from 'lucide-react';

export interface OptionQcm {
  id: string;
  label: string;
  sousTitre?: string;
}

interface QuestionChoixProps {
  numero: number;
  intitule: string;
  name: string;
  options: OptionQcm[];
  valeur: string | null;
  onChange: (id: string) => void;
  bonneReponseId?: string;
  revele?: boolean;
}

export function QuestionChoix({
  numero,
  intitule,
  name,
  options,
  valeur,
  onChange,
  bonneReponseId,
  revele = false,
}: QuestionChoixProps) {
  return (
    <fieldset className="rounded-3xl border border-ink/10 bg-card/80 p-5">
      <legend className="sr-only">{intitule}</legend>
      <p className="text-sm font-bold text-ink">
        <span className="mr-2 inline-grid h-6 w-6 place-items-center rounded-full bg-violet text-xs text-white">
          {numero}
        </span>
        {intitule}
      </p>

      <div className="mt-3 grid gap-2">
        {options.map((option, index) => {
          const choisie = valeur === option.id;
          const correcte = revele && option.id === bonneReponseId;
          const mauvaise = revele && choisie && option.id !== bonneReponseId;
          const etat = correcte
            ? 'border-teal bg-teal-soft/70'
            : mauvaise
              ? 'border-rose bg-rose-soft/80'
              : choisie
                ? 'border-violet bg-violet-soft/60'
                : 'border-ink/10 bg-white/60';

          return (
            <label
              key={option.id}
              className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-3 py-2.5 transition focus-within:ring-2 focus-within:ring-violet focus-within:ring-offset-2 focus-within:ring-offset-card ${etat} ${
                revele ? 'cursor-default' : 'hover:border-violet/50 hover:bg-violet-soft/40'
              }`}
            >
              <input
                type="radio"
                name={name}
                value={option.id}
                checked={choisie}
                disabled={revele}
                onChange={() => onChange(option.id)}
                className="sr-only"
              />
              <span
                aria-hidden
                className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${
                  correcte
                    ? 'bg-teal text-white'
                    : mauvaise
                      ? 'bg-rose text-white'
                      : choisie
                        ? 'bg-violet text-white'
                        : 'bg-paper text-ink-soft'
                }`}
              >
                {correcte || (choisie && !revele) ? (
                  <Check className="h-4 w-4" />
                ) : mauvaise ? (
                  <X className="h-4 w-4" />
                ) : (
                  String.fromCharCode(65 + index)
                )}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold leading-snug text-ink">
                  {option.label}
                </span>
                {option.sousTitre ? (
                  <span className="block text-xs text-ink-soft">{option.sousTitre}</span>
                ) : null}
                {correcte ? <span className="sr-only">Réponse correcte</span> : null}
                {mauvaise ? <span className="sr-only">Ta réponse, incorrecte</span> : null}
              </span>
            </label>
          );
        })}
      </div>

      {revele && bonneReponseId ? (
        <p className="mt-3 text-xs font-semibold text-ink-soft">
          Bonne réponse : {options.find((option) => option.id === bonneReponseId)?.label}
        </p>
      ) : null}
    </fieldset>
  );
}
