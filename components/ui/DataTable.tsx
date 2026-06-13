'use client';
import { ReactNode } from 'react';

interface Column<T = object> {
  key: string;
  header: string;
  align?: 'right';
  render?: (row: T) => ReactNode;
}

interface DataTableProps<T = Record<string, unknown>> {
  columns: Column<T>[];
  data: T[];
  onRowClick?: (row: T) => void;
  emptyMessage?: string;
}

export function DataTable<T extends object>({
  columns,
  data,
  onRowClick,
  emptyMessage = 'No records found',
}: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto -mx-5 sm:mx-0">
      <table className="w-full min-w-[640px] text-left">
        <thead>
          <tr>
            {columns.map(col => (
              <th
                key={col.key}
                className={`px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8] whitespace-nowrap ${col.align === 'right' ? 'text-right' : ''}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-12 text-center text-sm text-[#94A3B8]">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, i) => (
              <tr
                key={i}
                onClick={() => onRowClick?.(row)}
                className={`border-b border-[#F1F5F9] last:border-0 transition-colors ${i % 2 === 1 ? 'bg-[#F8FAFC]/40' : ''} ${onRowClick ? 'cursor-pointer hover:bg-[#EBF2FF]/40' : ''}`}
              >
                {columns.map(col => (
                  <td
                    key={col.key}
                    className={`px-4 py-3 text-sm text-[#334155] align-middle ${col.align === 'right' ? 'text-right' : ''}`}
                  >
                    {col.render ? col.render(row) : ((row as Record<string, unknown>)[col.key] as ReactNode)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
