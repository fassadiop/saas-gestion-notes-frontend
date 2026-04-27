import type { Anomalie } from "../types/dashboard.types";

const COLORS: Record<string, string> = {
  "Aucune publication": "bg-red-100 text-red-700",
  "Moyennes trop élevées": "bg-orange-100 text-orange-700",
  "Très faible performance": "bg-purple-100 text-purple-700",
};

const AnomaliesPanel = ({ data }: { data: Anomalie[] }) => {
  return (
    <div className="bg-white p-4 rounded-2xl shadow">
      <h3 className="font-semibold mb-4 text-red-600">
        Anomalies détectées
      </h3>

      {data.length === 0 && <p>Aucune anomalie</p>}

      {data.map((a, index) => (
        <div
          key={index}
          className={`p-2 mb-2 rounded text-sm ${COLORS[a.type]}`}
        >
          {a.type} — {a.ecole}
        </div>
      ))}
    </div>
  );
};

export default AnomaliesPanel;