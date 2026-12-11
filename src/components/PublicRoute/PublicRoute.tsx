import { Navigate, Outlet } from 'react-router-dom';
import { type RootState } from '../../redux/store';
import { useSelector } from 'react-redux';

export default function PublicRoute() {
  const isLoggedIn = useSelector((state: RootState) => state.auth.isLoggedIn);
  if (isLoggedIn) {
    return <Navigate to="/dictionary" replace />;
  } else {
    return <Outlet />;
  }
}
