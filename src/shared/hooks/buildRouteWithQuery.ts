export function buildRouteWithQuery(
  path: string,
  queryParams: Record<string, string>
) {
  const searchParams = new URLSearchParams(queryParams).toString();
  return `${path}?${searchParams}`;
}
