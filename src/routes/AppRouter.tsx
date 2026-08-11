import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const ListingsPage = lazy(() => import('../features/listings/pages/ListingsPage'));
const ListingDetailsPage = lazy(() => import('../features/listings/pages/ListingDetailsPage'));
const LoginPage = lazy(() => import('../features/auth/pages/LoginPage'));

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <Suspense fallback={<div>Loading...</div>}>
        <ListingsPage />
      </Suspense>
    ),
  },
  {
    path: '/listings/:id',
    element: (
      <Suspense fallback={<div>Loading...</div>}>
        <ListingDetailsPage />
      </Suspense>
    ),
  },
  {
    path: '/login',
    element: (
      <Suspense fallback={<div>Loading...</div>}>
        <LoginPage />
      </Suspense>
    ),
  },
]);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};

export default AppRouter;
