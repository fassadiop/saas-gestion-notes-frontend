import { useEffect, useState } from "react";
import { DataTable } from "../../components/ui/DataTable";
import { getClasses } from "../../services/classes.api";
import type { Classe } from "../../services/classes.api";
import { getAnnees } from "../../services/annees.api";
import type { AnneeScolaire } from "../../services/annees.api";
import { getBaremes } from "../../services/baremes.api";
import type { Bareme } from "../../services/baremes.api";
import BaremeCreateModal from "../../features/tenants/baremes/BaremeCreateModal";

export default function AffectationsPage() {
  const [classes, setClasses] = useState<Classe[]>([]);
  const [annees, setAnnees] = useState<AnneeScolaire[]>([]);
  const [baremes, setBaremes] = useState<Bareme[]>([]);

  const [classeId, setClasseId] = useState<number | "">("");
  const [anneeId, setAnneeId] = useState<number | "">("");
  const [openCreate, setOpenCreate] = useState(false);

  useEffect(() => {
    getClasses().then(setClasses);
    getAnnees().then(setAnnees);
  }, []);

  useEffect(() => {
    if (classeId && anneeId) {
      getBaremes(classeId, anneeId).then(setBaremes);
    }
  }, [classeId, anneeId]);

  const columns = [
    {
      header: "Matière",
      accessor: (r: Bareme) => r.matiere_nom,
    },
    {
      header: "Composante",
      accessor: (r: Bareme) => r.composante_nom,
    },
    {
      header: "Valeur max",
      accessor: (r: Bareme) => r.valeur_max,
    },
  ];

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">
        Affectations pédagogiques
      </h1>

      {/* Sélecteurs */}
      <div className="flex gap-4">
        <select
          className="border p-2 rounded"
          value={classeId}
          onChange={(e) => setClasseId(Number(e.target.value))}
        >
          <option value="">-- Classe --</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nom}
            </option>
          ))}
        </select>

        <select
          className="border p-2 rounded"
          value={anneeId}
          onChange={(e) => setAnneeId(Number(e.target.value))}
        >
          <option value="">-- Année scolaire --</option>
          {annees.map((a) => (
            <option key={a.id} value={a.id}>
              {a.libelle}
            </option>
          ))}
        </select>

        {classeId && anneeId && (
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded"
            onClick={() => setOpenCreate(true)}
          >
            + Ajouter
          </button>
        )}
      </div>

      {/* DataTable */}
      <DataTable<Bareme> columns={columns} data={baremes} />

      {openCreate && classeId && anneeId && (
        <BaremeCreateModal
          classeId={classeId}
          anneeId={anneeId}
          onClose={() => setOpenCreate(false)}
          onCreated={() =>
            getBaremes(classeId, anneeId).then(setBaremes)
          }
        />
      )}
    </div>
  );
}
