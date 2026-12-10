import { Navigate, Outlet } from 'react-router-dom';
import { type RootState } from '../../redux/store';
import { useSelector } from 'react-redux';

export default function PrivateRoute() {
  const isLoggedIn = useSelector((state: RootState) => state.auth.isLoggedIn);
  if (isLoggedIn) {
    return <Outlet />;
  } else {
    return <Navigate to="/login" replace />;
  }
}
