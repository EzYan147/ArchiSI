export type DataSourceMode = "mock" | "http";

const moduleEnvAliases: Record<string, string[]> = {
  STATION: ["STATION", "PARK"],
  ZONE: ["ZONE", "BUILDING"],
  WORKORDER: ["WORKORDER", "LEASE"],
  MOBILE_INSPECTION: ["MOBILE_INSPECTION", "MINIAPP"],
};

function normalizeMode(value: string | undefined): DataSourceMode {
  return value === "http" ? "http" : "mock";
}

export function getDataSourceMode(moduleName?: string): DataSourceMode {
  const env = import.meta.env as Record<string, string | undefined>;
  const aliasNames = moduleName ? moduleEnvAliases[moduleName.toUpperCase()] ?? [moduleName.toUpperCase()] : [];
  const scopedMode = aliasNames.map((name) => env[`VITE_${name}_DATA_SOURCE`]).find(Boolean);

  return normalizeMode(scopedMode ?? import.meta.env.VITE_DATA_SOURCE);
}

export function resolveAdapter<T>(mockAdapter: T, httpAdapter: T, moduleName?: string): T {
  return getDataSourceMode(moduleName) === "http" ? httpAdapter : mockAdapter;
}
