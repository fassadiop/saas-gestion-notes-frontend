import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

import type { WorkflowItem } from "../types/dashboard.types";

const COLORS: Record<string, string> = {
  BROUILLON: "#9CA3AF",
  VALIDE_ENSEIGNANT: "#3B82F6",
  VALIDE_DIRECTEUR: "#F59E0B",
  PUBLIE: "#10B981",
};

const WorkflowChart = ({ data }: { data: WorkflowItem[] }) => {
  return (
    <div className="bg-white p-4 rounded-2xl shadow">
      <h3 className="font-semibold mb-4">Workflow des bulletins</h3>

      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <XAxis dataKey="statut" />
          <YAxis />
          <Tooltip />

          <Bar dataKey="total">
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[entry.statut] || "#8884d8"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default WorkflowChart;