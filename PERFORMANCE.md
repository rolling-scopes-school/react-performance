# Performance Report

## Task

The goal of this task was to profile the unoptimized React application, identify performance bottlenecks, apply React performance optimizations, and compare the results before and after optimization.

## Profiling Environment

The application was profiled in development mode using React Developer Tools Profiler.

## Baseline Profiling

### Sorting Countries

Render duration: 423.5 ms

Observation:

Sorting countries caused the App component and the CountryList component to re-render. Most of the render time was spent inside CountryList.

Screenshot:

![Sorting before optimization](./screenshots/sorting-before.png)

---

### Searching for a Country

Render duration: 153.3 ms

Observation:

Searching for a country caused the App component and the CountryList component to re-render. The entire list was rendered again after the search value changed.

Screenshot:

![Search before optimization](./screenshots/search-before.png)

---

### Selecting a Different Year

Render duration: 319.9 ms

Observation:

Changing the selected year caused the App component and the CountryList component to re-render. Most of the render time was spent inside CountryList.

Screenshot:

![Year before optimization](./screenshots/year-before.png)

---

### Toggling Columns

Render duration: 376.7 ms

Observation:

Toggling columns caused the App component and the CountryList component to re-render. The whole country list was updated again.

Screenshot:

![Columns before optimization](./screenshots/columns-before.png)

---

## Baseline Findings

The main bottleneck was the CountryList component.

During sorting, searching, year selection and column toggling, the entire country list was re-rendered. React Profiler showed that most render time was spent inside CountryList.

## Applied Optimizations

The following optimizations were applied:

* Added useMemo for expensive computed values such as filtered and sorted country data.
* Added useMemo for derived application data.
* Added useCallback for event handlers to keep stable function references.
* Added React.memo to CountryList, CountryCard and DataTable components.
* Replaced unstable index keys with stable identifiers.
* Implemented list virtualization using react-window.
* Reduced unnecessary component re-renders.
* Optimized rendering of large country datasets.

## Optimized Profiling

### Sorting Countries

Render duration before: 423.5 ms

Render duration after: 35.7 ms

Improvement: 91.6%

Screenshot:

![Sorting after optimization](./screenshots/sorting-after.png)

---

### Searching for a Country

Render duration before: 153.3 ms

Render duration after: 39.1 ms

Improvement: 74.5%

Screenshot:

![Search after optimization](./screenshots/search-after.png)

---

### Selecting a Different Year

Render duration before: 319.9 ms

Render duration after: 29.7 ms

Improvement: 90.7%

Screenshot:

![Year after optimization](./screenshots/year-after.png)

---

### Toggling Columns

Render duration before: 376.7 ms

Render duration after: 23.9 ms

Improvement: 93.7%

Screenshot:

![Columns after optimization](./screenshots/columns-after.png)

---

## Before / After Comparison

| Interaction                | Before Render Duration | After Render Duration | Improvement |
| -------------------------- | ---------------------: | --------------------: | ----------: |
| Sorting Countries          |               423.5 ms |               35.7 ms |       91.6% |
| Searching for a Country    |               153.3 ms |               39.1 ms |       74.5% |
| Selecting a Different Year |               319.9 ms |               29.7 ms |       90.7% |
| Toggling Columns           |               376.7 ms |               23.9 ms |       93.7% |

## Improvement Formula

The percentage improvement was calculated using the following formula:

```text
(before - after) / before * 100
```

Example:

```text
(423.5 - 35.7) / 423.5 * 100 = 91.6%
```

## Conclusion

After applying memoization, stable callbacks, React.memo and virtualization, the application rendered significantly fewer unnecessary components.

The biggest improvements came from:

* memoization with useMemo;
* stable callbacks using useCallback;
* React.memo for component memoization;
* virtualization of the country list with react-window;
* replacing unstable index keys with stable identifiers.

The CountryList component was the primary bottleneck before optimization and showed the largest performance improvement after virtualization.

The optimizations significantly reduced render times across all tested interactions while maintaining the same functionality and user experience.
