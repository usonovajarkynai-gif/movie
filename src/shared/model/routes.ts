export const ROUTES = {
  HOME: "/",
  MOVIES: "/movie",
  SERIES: "/serie",
  TV: "/tv",
  PERSONS: "/person",
  MOVIE_DETAILS: "/movie/:id",
  SERIES_DETAILS: "/series/:id",
  SEARCH: "/search",
  MEDIA_CATEGORY: "/:category",
  MEDIA_FILTER: "/:category/:filter",
  MOVIES_NOW_PLAYING: '/movie/now-playing',
  MOVIES_UPCOMING: '/movie/upcoming',
  MOVIES_TOP_RATING: '/movie/top-rated',
  TV_ON_THE_AIR: '/tv/on-the-air',
  TV_AIRING_TODAY: '/tv/airing-today',
  TV_TOP_RATING: '/tv/top-rated',
} as const;

export type TRoute = keyof typeof ROUTES;
export type TRouteValue = (typeof ROUTES)[TRoute];

// Типизированные роуты для использования в компонентах
export const createRoute = (
  route: TRoute,
  params?: Record<string, string | number>
): string => {
  let path: string = ROUTES[route];

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      path = path.replace(`:${key}`, String(value));
    });
  }

  return path;
};
