type Anomalie = {
  type: string;
  inspection: string;
};

type Props = {
  data: Anomalie[];
};

const AnomaliesPanel = ({ data }: Props) => {
  if (!data || data.length === 0) {
    return (
      <div className="text-sm text-gray-400 bg-white p-4 rounded-xl shadow">
        Aucune anomalie détectée ✅
      </div>
    );
  }

  return (
    <div className="bg-red-50 border border-red-200 rounded-2xl p-4 shadow-sm">
      <h3 className="font-semibold text-red-700 mb-4 flex items-center gap-2">
        ⚠️ Anomalies détectées
        <span className="text-xs bg-red-200 px-2 py-1 rounded">
          {data.length}
        </span>
      </h3>

      <div className="space-y-2">
        {data.map((a, index) => (
          <div
            key={index}
            className="flex items-center justify-between bg-white p-2 rounded-lg border hover:bg-red-50 transition"
          >
            <div className="text-sm font-medium text-gray-700">
              {a.inspection}
            </div>

            <div className="text-xs text-red-600 font-medium">
              {formatType(a.type)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const formatType = (type: string) => {
  switch (type) {
    case "AUCUNE_PUBLICATION":
      return "Aucune publication";
    default:
      return type;
  }
};

export default AnomaliesPanel;