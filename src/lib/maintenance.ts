export const isPreviewBuild =
  process.env.VERCEL_ENV === "preview" || process.env.PREVIEW_NOINDEX === "true";

export const isMaintenanceMode = process.env.MAINTENANCE_MODE === "true";
