# price-formatter

A small JavaScript function that formats an amount of money, stored as
integer cents, as a euro string.

```js
formatPrice(1726);  // "€17.26"
formatPrice(5);     // "€0.05"
formatPrice(-150);  // "-€1.50"
```

## What I cared about
- **Spec first:** the behavior is written in `specs/` before the code.
- **Edge cases in the tests:** zero, amounts under one euro, round
  amounts, large values and negative amounts (refunds and discounts).
- **Negative numbers:** `Math.floor` rounds `-1.5` down to `-2`, which
  broke the output. The function works on the absolute value and puts
  the "-" back in front of the "€".
- **Decisions are recorded** in `DECISIONS.md`.

## Structure
- `specs/`: what the function should do
- `DECISIONS.md`: design decisions and why they were made
- `formatPrice.js`: implementation
- `formatPrice.test.js`: tests (Vitest)

## Run the tests
```
npm install
npm test
```

## Limits
Non-integer input is undefined. No thousands separators. Euro only.