export default function StepParent({ form, next, prev }: any) {
  const {
    register,
    formState: { errors },
    trigger,
  } = form;

  const handleNext = async () => {
    const valid = await trigger([
      "parent_nom",
      "parent_prenom",
      "parent_cni",
      "parent_telephone",
    ]);

    if (valid) next();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">Informations Parent</h2>
        <p className="text-gray-500 text-sm">
          Renseignez les informations du responsable légal
        </p>
      </div>

      {/* Form */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label>Nom</label>
          <input {...register("parent_nom")} className="input" />
          {errors.parent_nom && (
            <p className="error">{errors.parent_nom.message}</p>
          )}
        </div>

        <div>
          <label>Prénom</label>
          <input {...register("parent_prenom")} className="input" />
          {errors.parent_prenom && (
            <p className="error">{errors.parent_prenom.message}</p>
          )}
        </div>

        <div>
          <label>CNI</label>
          <input {...register("parent_cni")} className="input" />
          {errors.parent_cni && (
            <p className="error">{errors.parent_cni.message}</p>
          )}
        </div>

        <div>
          <label>Téléphone</label>
          <input {...register("parent_telephone")} className="input" />
          {errors.parent_telephone && (
            <p className="error">{errors.parent_telephone.message}</p>
          )}
        </div>

        <div className="col-span-2">
          <label>Email (optionnel)</label>
          <input {...register("parent_email")} className="input" />
          {errors.parent_email && (
            <p className="error">{errors.parent_email.message}</p>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-between mt-6">
        <button
          type="button"
          className="btn-secondary"
          onClick={prev}
        >
          ← Retour
        </button>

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