const levels = { debug: 10, info: 20, warn: 30, error: 40 } as const;
const min = levels[(process.env.LOG_LEVEL as keyof typeof levels) ?? "info"] ?? 20;

function emit(level: keyof typeof levels, a: unknown, m?: string) {
  if (levels[level] < min) return;
  const line = JSON.stringify({
    t: new Date().toISOString(),
    level,
    msg: m,
    ...(typeof a === "object" && a !== null ? a : { a })
  });
  if (level === "error") console.error(line);
  else if (level === "warn") console.warn(line);
  else console.log(line);
}

export const log = {
  debug: (a: unknown, m?: string) => emit("debug", a, m),
  info: (a: unknown, m?: string) => emit("info", a, m),
  warn: (a: unknown, m?: string) => emit("warn", a, m),
  error: (a: unknown, m?: string) => emit("error", a, m)
};
