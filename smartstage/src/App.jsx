import { useEffect, useState } from 'react';
import Header from './components/Header';
import StageCard from './components/StageCard';
import { getStages, getStageById } from './services/stageService';

export default function App() {
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState('');
  const [recherche, setRecherche] = useState('');
  const [ville, setVille] = useState('');
  const [stageSelectionne, setStageSelectionne] = useState(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [erreurDetails, setErreurDetails] = useState('');

  useEffect(() => {
    let actif = true;

    async function chargerStages() {
      try {
        const offres = await getStages();
        if (actif) setStages(offres);
      } catch {
        if (actif) setErreur('Impossible de charger les offres.');
      } finally {
        if (actif) setLoading(false);
      }
    }

    chargerStages();
    return () => { actif = false; };
  }, []);

  async function voirDetails(id) {
    setLoadingDetails(true);
    setErreurDetails('');
    setStageSelectionne(null);
    try {
      const stage = await getStageById(id);
      setStageSelectionne(stage);
      if (!stage) setErreurDetails('Cette offre est introuvable.');
    } catch {
      setErreurDetails('Impossible de charger les détails.');
    } finally {
      setLoadingDetails(false);
    }
  }

  function reinitialiserFiltres() {
    setRecherche('');
    setVille('');
  }

  const stagesFiltres = stages.filter((stage) => {
    const texte = recherche.toLowerCase();
    const correspondRecherche = stage.titre.toLowerCase().includes(texte);
    const correspondVille = ville === '' || stage.ville === ville;
    return correspondRecherche && correspondVille;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="mb-5 text-2xl font-bold">Offres de stage</h2>
        <div className="mb-6 grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto]">
          <div>
            <label htmlFor="recherche" className="mb-2 block text-sm font-medium">Rechercher par titre</label>
            <input id="recherche" type="search" value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              placeholder="Ex. React, Data Science…"
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 focus:border-blue-600 focus:outline-2 focus:outline-blue-600" />
          </div>
          <div>
            <label htmlFor="ville" className="mb-2 block text-sm font-medium">Ville</label>
            <select id="ville" value={ville} onChange={(e) => setVille(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 focus:border-blue-600 focus:outline-2 focus:outline-blue-600">
              <option value="">Toutes les villes</option>
              {[...new Set(stages.map((stage) => stage.ville))].sort().map((nomVille) => (
                <option key={nomVille} value={nomVille}>{nomVille}</option>
              ))}
            </select>
          </div>
          <button type="button" onClick={reinitialiserFiltres}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 font-medium transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
            Réinitialiser
          </button>
        </div>
        {loading && <p role="status">Chargement des offres...</p>}
        {erreur && <p role="alert" className="text-red-700">{erreur}</p>}
        {!loading && !erreur && (
          <>
            <p role="status" className="mb-4 text-sm text-slate-600">
              {stagesFiltres.length} offre(s) trouvée(s)
            </p>
            {stagesFiltres.length === 0 && <p>Aucune offre trouvée.</p>}
            <section aria-label="Liste des offres de stage" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {stagesFiltres.map((stage) => (
                <StageCard key={stage.id} stage={stage}
                  onVoirDetails={voirDetails} disabled={loadingDetails} />
              ))}
            </section>
          </>
        )}
        <div aria-live="polite" aria-atomic="true">
          {loadingDetails && <p className="mt-8">Chargement des détails...</p>}
          {erreurDetails && <p className="mt-8 text-red-700">{erreurDetails}</p>}
          {stageSelectionne && (
            <aside aria-label="Détails de l'offre" className="mt-8 rounded-xl border border-blue-200 bg-blue-50 p-5">
              <h3 className="text-xl font-bold">{stageSelectionne.titre}</h3>
              <p className="mt-2 text-slate-600">{stageSelectionne.entreprise} · {stageSelectionne.ville}</p>
              <p className="mt-2 text-sm">{stageSelectionne.domaine} · Durée : {stageSelectionne.duree}</p>
              <p className="mt-2">{stageSelectionne.description}</p>
              <button type="button" onClick={() => setStageSelectionne(null)}
                className="mt-4 rounded-lg bg-slate-800 px-4 py-2 text-white transition-colors hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-800">
                Fermer
              </button>
            </aside>
          )}
        </div>
      </main>
    </div>
  );
}
