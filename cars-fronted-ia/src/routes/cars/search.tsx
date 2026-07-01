import { createRoute, redirect } from '@tanstack/react-router';
import { Route as RootRoute } from '../__root';
import CarSearchPage from '../../pages/CarSearchPage';
import { tokenStorage } from '../../utils/token';

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/cars/search',
  beforeLoad: () => {
    const token = tokenStorage.getToken();
    if (!token) {
      throw redirect({ to: '/login' });
    }
  },
  component: CarSearchPage,
});
