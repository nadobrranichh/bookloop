import { Navigate, Outlet } from "react-router";
import Header from "../components/Header";
import { useUserStore } from "../store/useUserStore";

export default function ProtectedRoute() {
  const isAuth = useUserStore((s) => s.user.email !== null);

  if (!isAuth) return <Navigate to="/login" replace />;
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}
