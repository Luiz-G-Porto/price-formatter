import { test, expect } from "vitest";
import { formatPrice } from "./formatPrice.js";

test("formats positive amounts", () => {
  expect(formatPrice(1726)).toBe("€17.26");
  expect(formatPrice(3500000)).toBe("€35000.00");
  expect(formatPrice(5)).toBe("€0.05");
  expect(formatPrice(0)).toBe("€0.00");
});

test("formats negative amounts", () => {
  expect(formatPrice(-150)).toBe("-€1.50");
  expect(formatPrice(-5)).toBe("-€0.05");
  expect(formatPrice(-100)).toBe("-€1.00");
});