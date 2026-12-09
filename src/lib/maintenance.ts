const isVercelPreview = process.env.VERCEL_ENV === "preview";

export const isPreviewBuild = isVercelPreview || process.env.PREVIEW_NOINDEX === "true";

// Production opens only after an explicit launch setting.
export const isMaintenanceMode =
  process.env.MAINTENANCE_MODE === "true" ||
  (process.env.MAINTENANCE_MODE !== "false" &&
    process.env.NODE_ENV === "production" &&
    !isVercelPreview);
