
export default function StepEleve({ form, next }: any) {
  const {
    register,
    formState: { errors },
    trigger,
  } = form;

  const handleNext = async () => {
    const valid = await trigger([
      "nom",
      "prenom",
      "date_naissance",
      "sexe",
    ]);
    
    if (valid) next();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">Informations Élève</h2>
        <p className="text-gray-500 text-sm">
          Renseignez les informations de base de l’élève
        </p>
      </div>

      {/* Form */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label>Nom</label>
          <input {...register("nom")} className="input" />
          {errors.nom && <p className="error">{errors.nom.message}</p>}
        </div>

        <div>
          <label>Prénom</label>
          <input {...register("prenom")} className="input" />
          {errors.prenom && <p className="error">{errors.prenom.message}</p>}
        </div>

        <div>
          <label>Date de naissance</label>
          <input type="date" {...register("date_naissance")} className="input" />
          {errors.date_naissance && (
            <p className="error">{errors.date_naissance.message}</p>
          )}
        </div>

        <div>
          <label>Sexe</label>
          <select {...register("sexe")} className="input">
            <option value="M">Masculin</option>
            <option value="F">Féminin</option>
          </select>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end">
        <button
          type="button"
          className="btn-primary"
          onClick={handleNext}
        >
          Continuer →
        </button>
      </div>
    </div>
  );
}