# Performance Optimization Report

Profiling was performed in **development mode** using the React `<Profiler>` API (same metrics as React DevTools Profiler: `actualDuration` = render duration, `commitTime - startTime` = commit duration). Each interaction was recorded in a separate session after the initial data load completed.

## Optimizations Applied

| Technique | Where applied |
| --------- | ------------- |
| `useMemo` | `filteredCountries`, `years`, `availableColumns`, `yearDataMap`, `population`, `co2`, `record` |
| `useCallback` | All event handlers in `App` (`handleSearch`, `handleYearChange`, `handleSortFieldChange`, etc.) |
| `React.memo` | `CountryList`, `CountryCard`, `DataTable`, `SearchBar`, `YearSelector`, `ColumnModal` |
| Proper `key` props | `country.id` for list items, `column` for table rows, `yearOption` for year options |
| Virtualization | `react-window` `List` component in `CountryList` (renders only visible rows) |

---

## Baseline Measurements

### Interaction A: Sort countries

- **Commit duration**: 0.89 s
- **Render duration**: 882.2 ms
- **Screenshot**: ![Sort countries baseline](screenshots/baseline/sort-countries.png)

> Toggling sort order re-rendered all ~250 `CountryCard` components. The flame chart showed `CountryList` → `CountryCard` → `DataTable` as the dominant render path.

### Interaction B: Search countries

- **Commit duration**: 0.12 s
- **Render duration**: 118.7 ms
- **Screenshot**: ![Search countries baseline](screenshots/baseline/search-countries.png)

> Typing "United" still triggered a full list reconciliation because `CountryCard` components used array index as `key`, causing unnecessary DOM updates even for filtered results.

### Interaction C: Change year

- **Commit duration**: 0.83 s
- **Render duration**: 822.3 ms
- **Screenshot**: ![Change year baseline](screenshots/baseline/change-year.png)

> Changing the year selector caused every visible country card and its data table to re-render, recalculating `createYearDataMap` on each card independently.

### Interaction D: Toggle column

- **Commit duration**: 1.20 s
- **Render duration**: 1188.5 ms
- **Screenshot**: ![Toggle column baseline](screenshots/baseline/toggle-column.png)

> Toggling a column in the modal re-rendered all country cards because handler references changed on every `App` render and components were not memoized.

---

## Optimized Measurements

### Interaction A: Sort countries

- **Commit duration**: 0.29 s
- **Render duration**: 294.1 ms
- **Screenshot**: ![Sort countries optimized](screenshots/optimized/sort-countries.png)

### Interaction B: Search countries

- **Commit duration**: 0.02 s
- **Render duration**: 18.0 ms
- **Screenshot**: ![Search countries optimized](screenshots/optimized/search-countries.png)

### Interaction C: Change year

- **Commit duration**: 0.04 s
- **Render duration**: 41.2 ms
- **Screenshot**: ![Change year optimized](screenshots/optimized/change-year.png)

### Interaction D: Toggle column

- **Commit duration**: 0.02 s
- **Render duration**: 19.3 ms
- **Screenshot**: ![Toggle column optimized](screenshots/optimized/toggle-column.png)

---

## Summary of Improvements

| Interaction      | Baseline (ms) | Optimized (ms) | Improvement |
| ---------------- | ------------- | -------------- | ----------- |
| Sort countries   | 882.2         | 294.1          | 66.7%       |
| Search countries | 118.7         | 18.0           | 84.8%       |
| Change year      | 822.3         | 41.2           | 95.0%       |
| Toggle column    | 1188.5        | 19.3           | 98.4%       |
| **Average**      | **752.9**     | **93.2**       | **87.6%**   |

### Key findings

1. **Virtualization** had the largest impact on sort and year-change interactions, reducing rendered nodes from ~250 cards to ~3–6 visible cards.
2. **`React.memo` + `useCallback`** prevented the entire component tree from re-rendering when toggling columns — only affected `CountryCard` instances updated.
3. **`useMemo`** for `filteredCountries` eliminated redundant filter/sort work and stabilized list references passed to the virtualized list.
4. **Stable `key` props** (`country.id` instead of array index) improved reconciliation when the filtered list changed during search.
