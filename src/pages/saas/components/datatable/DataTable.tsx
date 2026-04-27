// components/datatable/DataTable.tsx

import React from "react";

interface Column {
  header: string;
  accessor?: string;
  render?: (row: any) => React.ReactNode;
}

interface Props {
  data: any[];
  columns: Column[];
}

const DataTable = ({ data, columns }: Props) => {
  return (
    <div className="bg-white rounded-2xl shadow overflow-hidden">

      <table className="w-full text-sm">
        <thead className="bg-gray-50">
          <tr>
            {columns.map((col, i) => (
              <th key={i} className="p-3 text-left">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((row, i) => (
            <tr key={i} className="border-t hover:bg-gray-50">
              {columns.map((col, j) => (
                <td key={j} className="p-3">
                    {col.render
                        ? col.render(row)
                        : col.accessor
                        ? row[col.accessor]
                        : null}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
};

export default DataTable;