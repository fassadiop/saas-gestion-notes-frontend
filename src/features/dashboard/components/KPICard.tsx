interface Props {
  title: string;
  value: number | string;
}

const KPICard = ({ title, value }: Props) => {
  return (
    <div className="bg-white shadow rounded-2xl p-4">
      <p className="text-sm text-gray-500">{title}</p>
      <h2 className="text-2xl font-bold">{value}</h2>
    </div>
  );
};

export default KPICard;