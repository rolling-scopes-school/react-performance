import { memo, useMemo } from 'react';
import type { YearData } from '../../types';
import { formatNumber } from '../../utils/format-utils';

import styles from './data-table.module.css';

type DataTableProps = {
  data: YearData[];
  year: number;
  columns: string[];
};

export const DataTable = memo(({ data, year, columns }: DataTableProps) => {
  const record = useMemo(() => {
    return data.find((yearData) => yearData.year === year);
  }, [data, year]);

  const rows = useMemo(() => {
    if (!record) {
      return [];
    }

    return columns.map((column) => ({
      key: column,
      label: column.replace(/_/g, ' ').toUpperCase(),
      value: formatNumber(record[column as keyof YearData] as number | undefined, {
        maximumFractionDigits: 2,
      }),
    }));
  }, [columns, record]);

  if (!record) {
    return <div className={styles.noData}>No data available for year {year}</div>;
  }

  return (
    <table className={styles.table}>
      <tbody>
        {rows.map((row) => (
          <tr key={row.key} className={styles.row}>
            <td className={styles.labelCell}>{row.label}</td>
            <td className={styles.valueCell}>{row.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
});

DataTable.displayName = 'DataTable';
