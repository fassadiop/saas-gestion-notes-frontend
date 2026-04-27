export default function StepResume({ form, prev }: any) {
  const data = form.getValues();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">Vérification</h2>
        <p className="text-gray-500 text-sm">
          Vérifiez les informations avant validation
        </p>
      </div>

      {/* Résumé */}
      <div className="grid grid-cols-2 gap-4">
        {/* Élève */}
        <div className="card">
          <h3 className="font-semibold mb-2">Élève</h3>
          <p className="font-medium">
            {data.prenom} {data.nom}
          </p>
          <p className="text-sm text-gray-500">
            Né(e) le {data.date_naissance}
          </p>
          <p className="text-sm">
            Sexe : {data.sexe === "M" ? "Masculin" : "Féminin"}
          </p>
        </div>

        {/* Parent */}
        <div className="card">
          <h3 className="font-semibold mb-2">Parent</h3>
          <p className="font-medium">
            {data.parent_prenom} {data.parent_nom}
          </p>
          <p className="text-sm">{data.parent_telephone}</p>
          <p className="text-sm text-gray-500">
            {data.parent_email || "Pas d’email"}
          </p>
        </div>

        {/* Localisation */}
        <div className="card col-span-2">
          <h3 className="font-semibold mb-2">Localisation</h3>
          <p className="text-sm">
            {data.departement} - {data.region}
          </p>
        </div>

        {/* Scolarité */}
        <div className="card col-span-2">
          <h3 className="font-semibold mb-2">Scolarité</h3>
          <p className="text-sm">
            Classe ID : {data.classe_id}
          </p>
          <p className="text-sm">
            Année ID : {data.annee_id}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-between">
        <button
          type="button"
          className="btn-secondary"
          onClick={prev}
        >
          ← Modifier
        </button>

        <button
          type="submit"
          className="btn-primary"
        >
          Confirmer l'inscription
        </button>
      </div>
    </div>
  );
}