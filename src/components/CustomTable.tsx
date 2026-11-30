type Column<T> = {
   key: keyof T;
   title: string;
   render?: (value: T[keyof T], row: T) => React.ReactNode;
};

type Props<T> = {
   data: T[];
   columns: Column<T>[];
   loading?: boolean;
   error?: string;
   emptyState?: React.ReactNode;
};

export const CustomTable = <T extends Record<string, unknown>>({
   data,
   columns,
   loading,
   error,
   emptyState,
}: Props<T>) => {
   return (
      <table>
         <thead className="text-left">
            {columns.map((column) => (
               <th key={String(column.key)}>{column.title}</th>
            ))}
         </thead>
         <tbody>
            {loading ? (
               <tr>
                  <td colSpan={columns.length}>Loading...</td>
               </tr>
            ) : error ? (
               <tr>
                  <td colSpan={columns.length}>Error: {error}</td>
               </tr>
            ) : data.length === 0 ? (
               <tr>
                  <td colSpan={columns.length}>
                     {emptyState || 'No data available.'}
                  </td>
               </tr>
            ) : (
               data.map((row) => (
                  <tr key={String(row[columns[0].key])}>
                     {columns.map((column) => {
                        const value = row[column.key];

                        return (
                           <td key={String(column.key)}>
                              {column.render
                                 ? column.render(value, row)
                                 : String(value)}
                           </td>
                        );
                     })}
                  </tr>
               ))
            )}
         </tbody>
      </table>
   );
};
