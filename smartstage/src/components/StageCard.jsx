export default function StageCard({ stage, onVoirDetails, disabled = false }) {
  return (
    <article className="flex flex-col rounded-xl border border-slate-200 border-t-4 border-t-blue-700 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <h3 className="text-lg font-semibold text-slate-900">{stage.titre}</h3>
      <p className="mt-1 text-slate-600">
        {stage.entreprise} — {stage.ville}
      </p>
      <p className="mt-3 self-start rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-800">{stage.domaine}</p>
      <p className="mt-3 mb-4 text-sm text-slate-700">Durée : {stage.duree}</p>
      <button
        type="button"
        disabled={disabled}
        onClick={() => onVoirDetails(stage.id)}
        className="mt-auto self-start rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-wait disabled:opacity-60"
      >
        Voir les détails
      </button>
    </article>
  );
}
