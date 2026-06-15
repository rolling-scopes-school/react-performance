import { memo, useMemo } from 'react';
import { List, type RowComponentProps } from 'react-window';
import type { Country } from '../../types';
import { CountryCard } from '../country-card/country-card';
import { getPopulationForYear, createYearDataMap } from '../../utils/data-transformers';

import styles from './country-list.module.css';

type CountryListProps = {
  countries: Country[];
  searchQuery: string;
  selectedColumns: string[];
  selectedRegion: string;
  selectedYear: number;
  sortField: 'name' | 'population';
  sortOrder: 'asc' | 'desc';
  onYearChange: (year: number) => void;
};

type CountryRowProps = {
  countries: Country[];
  selectedYear: number;
  selectedColumns: string[];
};

const CountryRow = ({
  index,
  style,
  countries,
  selectedYear,
  selectedColumns,
}: RowComponentProps<CountryRowProps>) => {
  const country = countries[index];

  return (
    <div style={style}>
      <CountryCard country={country} selectedYear={selectedYear} selectedColumns={selectedColumns} />
    </div>
  );
};

export const CountryList = memo(
  ({
    countries,
    searchQuery,
    selectedColumns,
    selectedRegion,
    selectedYear,
    sortField,
    sortOrder,
  }: CountryListProps) => {
    const normalizedSearchQuery = searchQuery.toLowerCase();

    const filteredCountries = useMemo(() => {
      return [...countries]
        .filter((country) => {
          const matchesSearch = country.id.toLowerCase().includes(normalizedSearchQuery);
          const matchesRegion =
            !selectedRegion || country.data.some((data) => data.region === selectedRegion);

          return matchesSearch && matchesRegion;
        })
        .sort((a, b) => {
          if (sortField === 'name') {
            return sortOrder === 'asc' ? a.id.localeCompare(b.id) : b.id.localeCompare(a.id);
          }

          const popA = getPopulationForYear(createYearDataMap(a.data), selectedYear) || 0;
          const popB = getPopulationForYear(createYearDataMap(b.data), selectedYear) || 0;

          return sortOrder === 'asc' ? popA - popB : popB - popA;
        });
    }, [countries, normalizedSearchQuery, selectedRegion, selectedYear, sortField, sortOrder]);

    const rowProps = useMemo(
      () => ({
        countries: filteredCountries,
        selectedYear,
        selectedColumns,
      }),
      [filteredCountries, selectedYear, selectedColumns]
    );

    return (
      <div className={styles.countryList}>
        <List
          rowComponent={CountryRow}
          rowCount={filteredCountries.length}
          rowHeight={260}
          rowProps={rowProps}
          overscanCount={3}
          style={{ height: '700px', width: '100%' }}
        />
      </div>
    );
  }
);

CountryList.displayName = 'CountryList';