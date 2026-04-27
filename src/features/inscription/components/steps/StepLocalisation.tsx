import { useEffect, useState } from "react";
import { getRegions, getDepartements } from "../../../../api/localisationService";

export default function StepLocalisation({ form, next, prev }: any) {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
    trigger,
  } = form;

  const [regions, setRegions] = useState<any[]>([]);
  const [departements, setDepartements] = useState<any[]>([]);

  const selectedRegion = watch("region_id");

  // 🔥 LOAD REGIONS
  useEffect(() => {
    const fetchRegions = async () => {
      const res = await getRegions();
      setRegions(res.data.results || res.data);
    };

    fetchRegions();
  }, []);

  // 🔥 LOAD DEPARTEMENTS
  useEffect(() => {
    if (!selectedRegion) return;

    const fetchDepartements = async () => {
      const res = await getDepartements(selectedRegion);
      setDepartements(res.data.results || res.data);
    };

    fetchDepartements();
  }, [selectedRegion]);

  const handleNext = async () => {
    const valid = await trigger(["region_id", "departement_id"]);
    if (valid) next();
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Localisation - Lieu de naissance</h2>

      <div className="grid grid-cols-2 gap-4">
        {/* REGION */}
        <div>
          <label>Région</label>
          <select
            {...register("region_id", { valueAsNumber: true })}
            className="input"
            onChange={(e) => {
              setValue("region_id", Number(e.target.value));
              setValue("departement_id", "");
            }}
          >
            <option value="">Choisir une région</option>
            {regions.map((r) => (
              <option key={r.id} value={r.id}>
                {r.nom}
              </option>
            ))}
          </select>
          {errors.region_id && <p className="error">{errors.region_id.message}</p>}
        </div>

        {/* DEPARTEMENT */}
        <div>
          <label>Département</label>
          <select
            {...register("departement_id", { valueAsNumber: true })}
            className="input"
            disabled={!selectedRegion}
          >
            <option value="">Choisir un département</option>
            {departements.map((d) => (
              <option key={d.id} value={d.id}>
                {d.nom}
              </option>
            ))}
          </select>

          {errors.departement_id && (
            <p className="error">{errors.departement_id.message}</p>
          )}
        </div>
      </div>

      <div className="flex justify-between">
        <button type="button" className="btn-secondary" onClick={prev}>
          ← Retour
        </button>

        <button type="button" className="btn-primary" onClick={handleNext}>
          Continuer →
        </button>
      </div>
    </div>
  );
}