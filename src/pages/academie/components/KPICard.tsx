type KPICardProps = {
  title: string;
  value: number | string;
  trend?: number; // ex: +5 ou -3
};

const KPICard = ({ title, value, trend }: KPICardProps) => {
  const trendColor =
    trend && trend > 0
      ? "text-green-600"
      : trend && trend < 0
      ? "text-red-600"
      : "text-gray-400";

  return (
    <div className="bg-white p-4 rounded-2xl shadow hover:shadow-md transition">
      <div className="text-sm text-gray-500">{title}</div>

      <div className="flex items-center justify-between mt-2">
        <div className="text-2xl font-bold">{value}</div>

        {trend !== undefined && (
          <div className={`text-sm font-medium ${trendColor}`}>
            {trend > 0 ? "↑" : trend < 0 ? "↓" : ""} {trend}%
          </div>
        )}
      </div>
    </div>
  );
};

export default KPICard;