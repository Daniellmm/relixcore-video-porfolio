const FIVERR_TRUE_VALUES = new Set(["1", "true", "yes", "on"]);

const envValue = (process.env.NEXT_PUBLIC_FIVERR_SAFE_MODE || "").toLowerCase();

export const isFiverrSafeMode = FIVERR_TRUE_VALUES.has(envValue);
