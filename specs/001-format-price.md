# 001 - formatPrice

## Purpose
Convert an amount of money, stored as integer cents,
into a text string in euros.

## Why
The amount is stored as integer cents to avoid floating-point rounding
errors (see D-001). Negative amounts, such as refunds and discounts, must
be formatted too (see D-002).

## Input
- `cents`: an integer, positive, negative or zero (example: `1726`, `-150`)

## Output
- A string made of: an optional "-", then "€", the euros, a dot,
  and exactly 2 digits for cents.
- The "-" comes before the "€". It appears only when `cents` is below 0.
- Zero has no sign.

## Examples
| Input   | Output       |
|---------|--------------|
| 1726    | "€17.26"     |
| 3500000 | "€35000.00"  |
| 5       | "€0.05"      |
| 0       | "€0.00"      |
| -150    | "-€1.50"     |
| -5      | "-€0.05"     |
| -100    | "-€1.00"     |

## Out of scope
- Non-integer input (e.g. `12.5`). Behavior is undefined.
- Thousands separators (e.g. "€35,000.00").
- Other currencies.

## Done when
- All examples above pass as tests in `formatPrice.test.js`
  (run with `npm test`).