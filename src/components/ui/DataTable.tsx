// src/components/ui/DataTable.tsx

import { useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  flexRender,
  getSortedRowModel,
  getPaginationRowModel,
} from "@tanstack/react-table";
import type { ColumnDef } from "@tanstack/react-table";

import type {
  SortingState,
  ColumnFiltersState,
} from "@tanstack/react-table";

interface DataTableProps<TData> {
  columns: ColumnDef<TData>[];
  data: TData[];
  searchKey?: keyof TData;
  showPagination?: boolean;

  total?: number;
  page?: number;
  pageSize?: number;
  onPageChange?: (page: number) => void;

  onSortingChange?: (sorting: any) => void;

  rowSelection?: any;
  onRowSelectionChange?: (value: any) => void;

  loading?: boolean;
}

export function DataTable<TData>({
  columns,
  data,
  searchKey,
  total,
  page = 1,
  pageSize = 10,
  onPageChange,
  onSortingChange,
  rowSelection,
  onRowSelectionChange,
  loading = false,
  showPagination = true,
}: DataTableProps<TData>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: pageSize,
  });
  const [globalFilter, setGlobalFilter] = useState("");

  const isServerSide = total !== undefined && page !== undefined;

  const table = useReactTable({
    data,
    columns,

    getRowId: (row: any) => String(row.id),

    state: {
      globalFilter,
      sorting,
      columnFilters,
      pagination,
      rowSelection: rowSelection ?? {},
    },

    onGlobalFilterChange: setGlobalFilter,

    onSortingChange: (updater) => {
      setSorting((prev) =>
        typeof updater === "function" ? updater(prev) : updater
      );

      onSortingChange?.(
        typeof updater === "function" ? updater(sorting) : updater
      );
    },

    onColumnFiltersChange: setColumnFilters,
    onPaginationChange: setPagination,
    onRowSelectionChange,

    enableRowSelection: true,

    manualPagination: isServerSide,
    manualSorting: !!onSortingChange,

    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),

    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),

    // 🔥 GLOBAL SEARCH MULTI COLONNES
    globalFilterFn: (row, _, filterValue) => {
      const values = Object.values(row.original)
        .join(" ")
        .toLowerCase();
      return values.includes(String(filterValue).toLowerCase());
    },
  });

  const effectivePageSize = pageSize || 10;
  const totalPages = Math.ceil((total ?? 0) / effectivePageSize);

  return (
    <div className="space-y-4">

      {/* 🔥 TOP BAR UX PREMIUM */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">

        {/* 🔍 Recherche globale */}
        {searchKey && !isServerSide && (
          <input
            value={globalFilter ?? ""}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="Rechercher..."
            className="border px-3 py-2 rounded w-full md:w-80"
          />
        )}

        {/* 🔢 Page size */}
        <select
          value={pagination.pageSize}
          onChange={(e) =>
            setPagination((p) => ({
              ...p,
              pageSize: Number(e.target.value),
            }))
          }
          className="border px-3 py-2 rounded w-full md:w-auto"
        >
          {[10, 20, 50, 100].map((size) => (
            <option key={size} value={size}>
              {size} lignes
            </option>
          ))}
        </select>

      </div>

      {/* 🔥 COMPTEUR */}
      <p className="text-sm text-gray-500">
        {table.getFilteredRowModel().rows.length} résultats
      </p>

      {/* 🔥 TABLE */}
      <div className="rounded-lg border border-gray-200 overflow-auto shadow-sm">
        <table className="w-full table-fixed">
          <thead className="bg-gray-100 border-b border-gray-200">
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((header) => (
                  <th
                    key={header.id}
                    className="px-3 py-2 text-left cursor-pointer select-none hover:bg-gray-100 text-sm font-semibold border-r border-gray-300 last:border-r-0"
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    <div className="flex items-center gap-1">
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}

                      {{
                        asc: "▲",
                        desc: "▼",
                      }[header.column.getIsSorted() as string] ?? ""}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="p-6 text-center text-gray-500"
                >
                  Chargement...
                </td>
              </tr>
            ) : table.getRowModel().rows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="p-6 text-center text-gray-500"
                >
                  Aucun résultat
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className={`border-b border-gray-200 transition ${
                    row.index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-gray-100 ${
                    row.getIsSelected() ? "bg-blue-50" : ""
                  }`}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-3 py-2 text-sm">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* 🔥 PAGINATION */}
      <div className="flex justify-between items-center pt-2 text-sm">

        {isServerSide ? (
          <>
            {showPagination && (
              <span className="text-gray-600">
                Page {page} / {totalPages}
              </span>
            )}

            {showPagination && (
              <div className="flex gap-2">
                <button
                  onClick={() => onPageChange?.(Math.max(1, page - 1))}
                  disabled={page <= 1}
                  className="px-3 py-1 border rounded disabled:opacity-50"
                >
                  Précédent
                </button>

                <button
                  onClick={() =>
                    onPageChange?.(page + 1)
                  }
                  disabled={page >= totalPages}
                  className="px-3 py-1 border rounded disabled:opacity-50"
                >
                  Suivant
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            <span className="text-gray-600">
              Page {table.getState().pagination.pageIndex + 1} sur{" "}
              {table.getPageCount()}
            </span>

            <div className="flex gap-2">
              <button
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                className="px-3 py-1 border rounded"
              >
                Précédent
              </button>

              <button
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                className="px-3 py-1 border rounded"
              >
                Suivant
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}