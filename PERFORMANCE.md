# Performance Report

## Environment

- App: CO2 Emissions Data Explorer
- Browser: Chrome
- Profiling tool: React DevTools Profiler
- Mode: development
- URL: http://127.0.0.1:5173/

## Baseline Profiling

The initial profiling pass was recorded before applying React performance optimizations.

| Interaction                | Baseline render duration | Main bottleneck                                 |
| -------------------------- | -----------------------: | ----------------------------------------------- |
| Sorting countries          |                 451.7 ms | CountryList and CountryCard re-renders          |
| Searching for a country    |                 216.6 ms | CountryList filtering and repeated card renders |
| Selecting a different year |                  37.1 ms | YearSelector update and CountryList re-render   |
| Toggling columns           |                  53.2 ms | ColumnModal update and table/card re-renders    |

### Baseline Screenshots

![Baseline sorting](docs/performance/baseline-sorting.png)

![Baseline search](docs/performance/baseline-search.png)

![Baseline year](docs/performance/baseline-year.png)

![Baseline columns](docs/performance/baseline-columns.png)

## Optimizations Applied

- Used `useMemo` for derived data:
  - available years;
  - available columns;
  - filtered and sorted countries;
  - population lookup map;
  - visible virtualized countries;
  - year data lookup in country cards and tables;
  - rendered table rows;
  - selected column lookup set.
- Used `useCallback` for stable event handlers:
  - search input updates;
  - year changes;
  - sorting changes;
  - sort order toggling;
  - column toggling;
  - modal opening and closing;
  - local input/select handlers.
- Used `React.memo` for components that can skip unnecessary re-renders:
  - `CountryList`;
  - `CountryCard`;
  - `DataTable`;
  - `SearchBar`;
  - `YearSelector`;
  - `ColumnModal`.
- Replaced index-based keys with stable keys:
  - country list now uses `country.id`;
  - data table rows now use the column key.
- Implemented simple list virtualization:
  - only the currently visible country cards plus a small overscan buffer are rendered;
  - the remaining list height is represented by a spacer;
  - this reduces the number of mounted `CountryCard` and `DataTable` components during expensive interactions.

## Optimized Profiling

The same interactions were recorded after applying the optimizations.

| Interaction                | Baseline render duration | Optimized render duration | Improvement |
| -------------------------- | -----------------------: | ------------------------: | ----------: |
| Sorting countries          |                 451.7 ms |                    4.4 ms |       99.0% |
| Searching for a country    |                 216.6 ms |                    7.8 ms |       96.4% |
| Selecting a different year |                  37.1 ms |                   20.2 ms |       45.6% |
| Toggling columns           |                  53.2 ms |                    8.9 ms |       83.3% |

### Optimized Screenshots

![Optimized sorting](docs/performance/optimized-sorting.png)

![Optimized search](docs/performance/optimized-search.png)

![Optimized year](docs/performance/optimized-year.png)

![Optimized columns](docs/performance/optimized-columns.png)

## Results Summary

The largest improvement came from reducing unnecessary list rendering. Sorting improved from 451.7 ms to 4.4 ms, and searching improved from 216.6 ms to 7.8 ms. Memoization reduced repeated calculations, stable callbacks helped memoized children skip renders, and virtualization prevented the full country list from being mounted during every interaction.

The year change interaction improved less than sorting and searching because changing the selected year still needs to update visible country cards and their table values.
