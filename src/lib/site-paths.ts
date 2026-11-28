export const SITE_BASE_PATH =
  process.env.NODE_ENV === "production" ? "/First_Meta_Demo" : "";

export function withBasePath(path: string): string {
  if (!path.startsWith("/") || path.startsWith("//") || !SITE_BASE_PATH) {
    return path;
  }

  if (path === SITE_BASE_PATH || path.startsWith(`${SITE_BASE_PATH}/`)) {
    return path;
  }

  return `${SITE_BASE_PATH}${path}`;
}
