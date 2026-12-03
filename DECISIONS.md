# Decision Log

## D-001: Money is handled as integer cents
- **Date:** 2 Dec 2026
- **Status:** Accepted
- **Context:** Decimal numbers in JavaScript can produce rounding
  errors (`0.1 + 0.2` gives `0.30000000000000004`).
- **Decision:** `formatPrice` takes an integer number of cents and
  builds the euro string from it.
- **Consequence:** Callers must convert to cents before calling.
  Non-integer input is undefined.

## D-002: Negative amounts use the absolute value plus a sign
- **Date:** 3 Dec 2026
- **Status:** Accepted (can be revisited)
- **Context:** Negative amounts (refunds, discounts) must be formatted
  too. `formatPrice(-150)` returned `"€-2.-50"`, because `Math.floor`
  rounds negatives down (`-1.5` becomes `-2`) and `%` keeps the minus
  sign.
- **Decision:** The function works on the absolute value (`Math.abs`),
  so `Math.floor` only sees non-negative numbers. A "-" is put in front
  of the "€" when the input is below 0. Zero has no sign.
- **Consequence:** `formatPrice(-150)` returns `"-€1.50"`. Non-integer
  input is still undefined.