import { memo, useMemo } from 'react';
import type { Country } from '../../types';
import { DataTable } from '../data-table/data-table';
import {
  getPopulationForYear,
  getCo2ForYear,
  createYearDataMap,
} from '../../utils/data-transformers';
import { formatNumber } from '../../utils/format-utils';
import styles from './country-card.module.css';

type CountryCardProps = {
  country: Country;
  selectedYear: number;
  selectedColumns: string[];
};

export const CountryCard = memo(({ country, selectedYear, selectedColumns }: CountryCardProps) => {
  const yearDataMap = useMemo(() => createYearDataMap(country.data), [country.data]);

  const population = useMemo(
    () => getPopulationForYear(yearDataMap, selectedYear),
    [yearDataMap, selectedYear]
  );

  const co2 = useMemo(
    () => getCo2ForYear(yearDataMap, selectedYear),
    [yearDataMap, selectedYear]
  );

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>{country.id}</h3>
        {country.iso_code && <span className={styles.isoCode}>{country.iso_code}</span>}
      </div>

      <div className={styles.stats}>
        <div>
          Population ({selectedYear}): {formatNumber(population)}
        </div>
        <div>
          CO₂ Emissions ({selectedYear}): {formatNumber(co2)} tonnes
        </div>
      </div>

      <DataTable data={country.data} year={selectedYear} columns={selectedColumns} />
    </div>
  );
});

CountryCard.displayName = 'CountryCard';
