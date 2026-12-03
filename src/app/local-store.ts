import { useEffect, useState } from "react";

export function readLocal<T>(key: string, fallback: T): T {
  try {
    const previousKey = key.startsWith("korapass.") ? key.replace("korapass.", "ticketi.") : null;
    const value =
      window.localStorage.getItem(key) ??
      (previousKey ? window.localStorage.getItem(previousKey) : null);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeLocal<T>(key: string, value: T) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function useLocalState<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => readLocal(key, fallback));

  useEffect(() => {
    writeLocal(key, value);
  }, [key, value]);

  return [value, setValue] as const;
}
