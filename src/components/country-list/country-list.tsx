import { memo, useCallback, useMemo, useRef, useState } from 'react';
import type { CSSProperties, UIEvent } from 'react';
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
};

const CARD_HEIGHT = 320;
const LIST_HEIGHT = 720;
const OVERSCAN_ITEMS = 2;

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
    const listRef = useRef<HTMLDivElement>(null);
    const [scrollTop, setScrollTop] = useState(0);

    const normalizedSearchQuery = searchQuery.trim().toLowerCase();

    const populationByCountry = useMemo(() => {
      return new Map(
        countries.map((country) => [
          country.id,
          getPopulationForYear(createYearDataMap(country.data), selectedYear) || 0,
        ])
      );
    }, [countries, selectedYear]);

    const filteredCountries = useMemo(() => {
      return countries
        .filter((country) => {
          const matchesSearch = country.id.toLowerCase().includes(normalizedSearchQuery);
          const matchesRegion =
            !selectedRegion || country.data.some((yearData) => yearData.region === selectedRegion);

          return matchesSearch && matchesRegion;
        })
        .sort((countryA, countryB) => {
          if (sortField === 'name') {
            return sortOrder === 'asc'
              ? countryA.id.localeCompare(countryB.id)
              : countryB.id.localeCompare(countryA.id);
          }

          const populationA = populationByCountry.get(countryA.id) || 0;
          const populationB = populationByCountry.get(countryB.id) || 0;

          return sortOrder === 'asc' ? populationA - populationB : populationB - populationA;
        });
    }, [
      countries,
      normalizedSearchQuery,
      populationByCountry,
      selectedRegion,
      sortField,
      sortOrder,
    ]);

    const handleScroll = useCallback((event: UIEvent<HTMLDivElement>) => {
      setScrollTop(event.currentTarget.scrollTop);
    }, []);

    const { visibleCountries, topSpacerStyle, bottomSpacerStyle } = useMemo(() => {
      const visibleItemCount = Math.ceil(LIST_HEIGHT / CARD_HEIGHT);
      const maxFirstVisibleIndex = Math.max(filteredCountries.length - visibleItemCount, 0);
      const firstVisibleIndex = Math.min(
        Math.floor(scrollTop / CARD_HEIGHT),
        maxFirstVisibleIndex
      );
      const startIndex = Math.max(firstVisibleIndex - OVERSCAN_ITEMS, 0);
      const endIndex = Math.min(
        firstVisibleIndex + visibleItemCount + OVERSCAN_ITEMS,
        filteredCountries.length
      );

      return {
        visibleCountries: filteredCountries.slice(startIndex, endIndex),
        topSpacerStyle: { height: startIndex * CARD_HEIGHT } satisfies CSSProperties,
        bottomSpacerStyle: {
          height: Math.max(filteredCountries.length - endIndex, 0) * CARD_HEIGHT,
        } satisfies CSSProperties,
      };
    }, [filteredCountries, scrollTop]);

    if (filteredCountries.length === 0) {
      return <div className={styles.emptyState}>No countries found</div>;
    }

    return (
      <div ref={listRef} className={styles.countryList} onScroll={handleScroll}>
        <div style={topSpacerStyle} aria-hidden="true" />
        {visibleCountries.map((country) => (
          <CountryCard
            key={country.id}
            country={country}
            selectedYear={selectedYear}
            selectedColumns={selectedColumns}
          />
        ))}
        <div style={bottomSpacerStyle} aria-hidden="true" />
      </div>
    );
  }
);

CountryList.displayName = 'CountryList';
