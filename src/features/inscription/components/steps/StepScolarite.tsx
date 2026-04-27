import { useEffect, useState } from "react";
import { getClasses, getAnneeActive } from "../../../../api/scolarite";

export default function StepScolarite({ form, next, prev }: any) {
  const {
    register,
    formState: { errors },
    setValue,
  } = form;

  const [classes, setClasses] = useState<any[]>([]);
  const [annee, setAnnee] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const active = await getAnneeActive();
        setAnnee(active);

        // 🔥 IMPORTANT : injecter valeur dans le form
        setValue("annee_id", String(active.id), {
          shouldValidate: true,
          shouldDirty: true,
        });

        const allClasses = await getClasses();

        const filtered = allClasses.filter(
          (c: any) =>
            c.annee === active.id || c.annee?.id === active.id
        );

        setClasses(filtered);
      } catch (error) {
        console.error("Erreur chargement scolarité", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [setValue]);

  const handleNext = async () => {
    const values = form.getValues();

    console.log("VALUES =", values);

    // 🔥 validation manuelle propre
    if (!values.classe_id) {
      alert("Veuillez choisir une classe");
      return;
    }

    if (!values.annee_id) {
      alert("Année non définie");
      return;
    }

    next();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">Scolarité</h2>
        <p className="text-gray-500 text-sm">
          Choisissez la classe et l’année scolaire
        </p>
      </div>

      {/* Form */}
      {loading ? (
        <p>Chargement...</p>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {/* CLASSE */}
          <div>
            <label>Classe</label>
            <select
              {...register("classe_id", {
                required: "Classe obligatoire",
              })}
              className="input"
              defaultValue=""
            >
              <option value="">Choisir une classe</option>
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nom}
                </option>
              ))}
            </select>

            {errors.classe_id && (
              <p className="error">{errors.classe_id.message}</p>
            )}
          </div>

          {/* ANNEE */}
          <div>
            <label>Année scolaire</label>

            {/* 🔥 CHAMP RÉEL (COMME LES AUTRES STEPS) */}
            <input
              type="hidden"
              {...register("annee_id", { required: true })}
            />

            {/* affichage */}
            <input
              value={annee?.libelle || ""}
              disabled
              className="input bg-gray-100"
            />
          </div>
        </div>
      )}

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