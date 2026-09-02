import React from 'react';

interface TableRow {
  _key?: string;
  _type?: string;
  cells?: string[];
}

interface TableBlockValue {
  rows?: TableRow[];
}

interface TableBlockProps {
  value?: TableBlockValue;
}

export function TableBlock({ value }: TableBlockProps) {
  const rows = value?.rows;

  if (!rows || rows.length === 0) {
    return null;
  }

  const [headerRow, ...bodyRows] = rows;
  const headerCells = headerRow?.cells || [];

  return (
    <div className="my-8 overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          {headerCells.length > 0 && (
            <thead>
              <tr className="border-b border-border bg-muted/80">
                {headerCells.map((cell, cellIndex) => (
                  <th
                    key={cellIndex}
                    scope="col"
                    className="py-3.5 px-4 font-semibold text-foreground text-xs uppercase tracking-wider whitespace-nowrap font-poppins"
                  >
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody className="divide-y divide-border">
            {bodyRows.map((row, rowIndex) => {
              const cells = row.cells || [];
              return (
                <tr
                  key={row._key || rowIndex}
                  className="transition-colors hover:bg-muted/40 odd:bg-transparent even:bg-muted/20"
                >
                  {cells.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className="py-3.5 px-4 text-foreground/70 leading-normal"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
