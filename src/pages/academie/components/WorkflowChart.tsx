import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer
} from "recharts";

const COLORS = ["#22c55e", "#facc15", "#ef4444", "#3b82f6"];

const WorkflowChart = ({ data }: any) => {

  const chartData = data.map((w: any) => ({
    name: w.statut,
    value: w.total,
  }));

  const cells = chartData.map((item: any, index: number) => (
    <Cell key={index} fill={COLORS[index % COLORS.length]} />
  ));

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h3 className="font-semibold mb-4">Workflow des bulletins</h3>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie data={chartData} dataKey="value" nameKey="name">
            {cells}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default WorkflowChart;