import { createBrowserRouter } from "react-router-dom";
import Layout from "../layout/Layout";
import { ROUTES } from "../../shared/model/routes";
import { lazy, Suspense } from "react";
import Providers from "../providers/Providers";
const SearchPage = lazy(() => import("../../pages/seacrhPage/Search.page"));
const HomePage = lazy(() => import("../../pages/homePage/Home.page"));
const MediaPage = lazy(() => import("../../pages/mediaPage/Media.page"));
const MovieDetailPage = lazy(
  () => import("../../pages/movieDetailPage/MovieDetail.page")
);

const AppRouter = createBrowserRouter([
  {
    element: (
      <Providers>
        <Layout />
      </Providers>
    ),
    children: [
      {
        path: ROUTES.HOME,
        element: (
          <Suspense fallback={<div>Загрузка...</div>}>
            <HomePage />
          </Suspense>
        ),
      },
      {
        path: ROUTES.SEARCH,
        element: (
          <Suspense fallback={<div>Загрузка...</div>}>
            <SearchPage />
          </Suspense>
        ),
      },
      {
        path: ROUTES.MEDIA_CATEGORY,
        element: (
          <Suspense>
            <MediaPage />
          </Suspense>
        ),
      },
      {
        path: ROUTES.MEDIA_FILTER,
        element: (
          <Suspense>
            <MediaPage />
          </Suspense>
        ),
      },
      {
        path: ROUTES.MOVIE_DETAILS,
        element: (
          <Suspense>
            <MovieDetailPage />
          </Suspense>
        ),
      },
    ],
  },
]);

export default AppRouter;
