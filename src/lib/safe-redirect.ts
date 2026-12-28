
const SAFE_ORIGIN = "https://ship-streak.invalid";

export function getSafeRedirectPath(
  nextPath: string | null | undefined,
): string {
  if (
    !nextPath ||
    !nextPath.startsWith("/") ||
    nextPath.startsWith("//") ||
    nextPath.includes("\\") ||
    /[\u0000-\u001f]/.test(nextPath)
  ) {
    return "/";
  }

  try {
    const destination = new URL(nextPath, SAFE_ORIGIN);

    if (destination.origin !== SAFE_ORIGIN) {
      return "/";
    }

    if (destination.pathname.startsWith("//")) {
      return "/";
    }

    return (
      destination.pathname +
      destination.search +
      destination.hash
    );
  } catch {
    return "/";
  }
}
