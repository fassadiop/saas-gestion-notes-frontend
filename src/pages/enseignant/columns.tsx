// src/pages/enseignant/columns.tsx

import type { ColumnDef } from "@tanstack/react-table";
import { Link } from "react-router-dom";
import type { Classe } from "../../api/enseignant";

export const classeColumns: ColumnDef<Classe>[] = [
  {
    accessorKey: "nom",
    header: "Classe",
    cell: ({ row }) => (
      <Link
        to={`/enseignant/classes/${row.original.id}/eleves`}
        className="text-primary underline"
      >
        {row.original.nom}
      </Link>
    ),
  },
];
