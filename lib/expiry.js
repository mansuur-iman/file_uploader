export function getExpiryDate(expire) {
  if (!expire) {
    throw new Error("Expiry is required.");
  }

  const now = new Date();

  const sanitizedExpire = expire.trim().toLowerCase();

  const value = parseInt(sanitizedExpire);

  if (isNaN(value)) {
    throw new Error("invalid expiry number.");
  }

  if (sanitizedExpire.endsWith("d") || sanitizedExpire.endsWith("days")) {
    now.setDate(now.getDate() + value);
  } else if (
    sanitizedExpire.endsWith("h") ||
    sanitizedExpire.endsWith("hrs") ||
    sanitizedExpire.endsWith("hours")
  ) {
    now.setHours(now.getHours() + value);
  } else {
    throw new Error("invalid expiry date.");
  }

  return now;
}
