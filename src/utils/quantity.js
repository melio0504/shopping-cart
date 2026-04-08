export function sanitizeQuantity(value, fallback = 1) {
  const parsed = Number.parseInt(String(value), 10);

  if (Number.isNaN(parsed)) {
    return fallback;
  }

  return Math.max(1, parsed);
}

export function nextQuantity(value, delta) {
  return Math.max(1, sanitizeQuantity(value) + delta);
}
