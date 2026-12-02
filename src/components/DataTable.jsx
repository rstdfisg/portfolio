/**
 * Simple responsive table for project write-ups, placed through a Markdown slot.
 * `columns`: header labels. `rows`: arrays of cell values (use null for "not measured yet").
 * `caption`: optional note shown under the table.
 */
function DataTable({ columns, rows, caption }) {
  return (
    <figure className="my-6 -mx-4 sm:mx-0">
      <div className="overflow-x-auto sm:rounded-xl border-y sm:border border-line bg-surface">
        <table className="w-full text-sm sm:text-base text-main-text">
          <thead>
            <tr className="border-b border-line">
              {columns.map((c) => (
                <th key={c} scope="col" className="px-4 py-3 text-left font-semibold whitespace-nowrap">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]} className="border-b border-line last:border-0">
                {row.map((cell, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className="px-4 py-3 text-left font-mono font-normal whitespace-nowrap">
                      {cell}
                    </th>
                  ) : (
                    <td key={i} className="px-4 py-3 font-mono whitespace-nowrap">
                      {cell ?? <span className="text-gray-text">—</span>}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && <figcaption className="px-4 sm:px-0 pt-2 text-sm text-gray-text">{caption}</figcaption>}
    </figure>
  );
}

export default DataTable;
