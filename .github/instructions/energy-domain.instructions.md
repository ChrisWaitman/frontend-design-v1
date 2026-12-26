---
applyTo: "**/*.{ts,tsx,js,jsx}"
---

# Energy Domain Instructions

These rules apply to energy-sector business applications that display, compare, aggregate, or export energy and power data. Preserve terminology and semantics from source systems and business processes. Do not infer domain meaning from a field name alone.

## 1. Units and quantities
- Distinguish energy from power: energy is an amount over a period; power is a rate or instantaneous value.
- Use correct SI symbols and capitalisation: `W`, `kW`, `MW`, `Wh`, `kWh`, `MWh`, `GWh`.
- Never use `kW` and `kWh` interchangeably.
- Make units visible in labels, axes, tooltips, tables, exports, and KPI descriptions.
- Do not add, compare, or aggregate incompatible units without an explicit conversion.
- Keep raw values numeric. Apply locale-aware formatting at the presentation boundary, for example with `Intl.NumberFormat`.
- Avoid rounding intermediate calculations. Round for display or where a documented business rule requires it.
- If a conversion factor or unit convention is not defined by the source contract, ask or document the assumption.

## 2. Time, timestamps, and time zones
- Represent instants consistently in UTC or ISO 8601 with an explicit offset at system boundaries. A timezone-free timestamp is not an unambiguous instant.
- Convert to the relevant IANA time zone for display and for business concepts explicitly defined in local time.
- Do not assume the browser time zone is the business time zone.
- Distinguish an instant from a local calendar date, delivery period, and measurement interval.
- Define and preserve interval start/end semantics (for example, start-inclusive/end-exclusive).
- Account for daylight-saving transitions. A local day can contain 23 or 25 hours; do not assume every local day has 24 hourly intervals.
- During the autumn clock change, repeated local times must remain distinguishable through offset or interval identity. During the spring change, do not fabricate a nonexistent local interval.
- Avoid ad hoc timestamp parsing or string slicing. Use established date/time utilities and tested conversion functions.

## 3. Time-series data and aggregation
- Preserve source time resolution and interval boundaries. Do not silently convert quarter-hourly, hourly, daily, or other interval data.
- Establish whether values represent interval energy, average power, instantaneous power, cumulative meter readings, or another measure before aggregating.
- Sum interval energy only across compatible, non-overlapping intervals and compatible units.
- Calculate energy from power only when measurement meaning, interval duration, and integration method are known.
- Never sum power values as if they were energy.
- Treat cumulative meter readings as counters; handle resets, rollovers, corrections, and missing readings according to documented source rules.
- Do not interpolate, fill, or extrapolate missing intervals unless explicitly allowed. Mark estimated values and preserve their method/provenance.
- Avoid double-counting overlapping or duplicated intervals.
- Keep raw/source data distinguishable from transformed, aggregated, corrected, or estimated data.

## 4. Data quality and provenance
- Distinguish relevant source categories such as measured/actual, estimated, corrected, forecast, planned, and preliminary data. Use source-system terminology.
- Never silently mix actual, historical, forecast, planned, or estimated values in one series or KPI.
- If mixed values are intentionally shown, distinguish them through labels, legends, styles, tooltips, or annotations.
- Preserve source identifiers, revision/version information, status, and timestamps where needed for traceability.
- Handle missing, delayed, stale, invalid, and zero values differently. Missing is not automatically zero.
- Make freshness visible where it affects interpretation. Distinguish event time (when the measurement applies) from ingestion/update time (when received).
- Do not conceal data-quality problems by replacing invalid values with plausible numbers.

## 5. Forecasts and comparisons
- Show forecast horizon, issue/creation time, and forecast version when available.
- Distinguish forecast values from realised values; do not imply forecasts are measurements.
- Align periods, time zones, units, and interval definitions before comparisons.
- Make the comparison baseline explicit (for example previous day, previous month, same period last year, plan, or forecast).
- Handle zero or missing denominators explicitly in percentage calculations; do not emit misleading infinities or fabricated percentages.
- Explain whether a value is absolute, relative, normalised, or weather-/temperature-adjusted when relevant.

## 6. KPIs and business rules
- Do not invent KPI definitions. Use documented business definitions, source contracts, or existing implementations.
- For non-obvious KPIs, document numerator, denominator, unit, time window, exclusions, and aggregation method.
- Keep domain calculations in testable domain/service utilities, not chart or table components.
- Make assumptions and exclusions visible when they materially affect a result.
- Treat contractual, regulatory, settlement, billing, and operational calculations as high impact; verify authoritative definitions before changing them.
- Do not silently change rounding, sign conventions, tolerances, thresholds, or inclusion rules.

## 7. Charts and visual presentation
- Follow the React instructions: Apache ECharts is the default chart library, used through shared chart components.
- Label axes and tooltips with the correct quantity and unit.
- Show time zone and interval context when local time or delivery periods could be ambiguous.
- Visually distinguish actual, forecast, estimated, and planned data.
- Preserve gaps for missing intervals unless an explicit display rule says otherwise. Do not draw a continuous line implying data exists where it does not.
- Aggregate or downsample large time series without changing their meaning.
- Make negative, zero, outlier, and missing values interpretable; do not hide them through arbitrary axis limits or styling.
- Ensure chart exports retain units, period, time-zone context, and data-category labels.

## 8. Tables, exports, and reporting
- Include units in column headings or clearly associated metadata.
- Preserve precision and source resolution in exports unless display-rounded values are explicitly requested.
- Include time-zone and interval information in exported time-series data.
- Keep raw values separate from formatted values; do not export locale-formatted strings as numeric data unless explicitly required.
- Preserve provenance and quality flags where relevant.
- Ensure totals and subtotals use the same documented aggregation rules as the UI.

## 9. Testing energy logic
Depending on the feature, test:
- Unit conversions and rejection of incompatible units.
- Interval boundaries and aggregation.
- Daylight-saving spring-forward and autumn-repeat dates in relevant time zones.
- Missing, duplicate, delayed, stale, and invalid intervals.
- Counter resets or rollovers for cumulative meter readings.
- Forecast/actual separation and forecast version selection.
- Zero denominators, negative values, and rounding boundaries.
- Known examples from authoritative business specifications or source-system contracts.

Use fixed timestamps and explicit time zones in tests. Avoid dependence on the machine's local time zone or current date.

## 10. Missing information
If a source field, API contract, or business specification does not define a unit, interval convention, time zone, quality status, sign convention, or KPI formula, do not guess. Inspect existing code and documentation. If ambiguity remains material, ask for clarification and state the assumption that would otherwise be required.
