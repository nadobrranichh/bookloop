import { Navigate, Outlet } from "react-router";
import Header from "../components/Header";
import { useUserStore } from "../store/useUserStore";
import { useQuery } from "@tanstack/react-query";
import { requestInit, sendRequest } from "../http";
import { Box, CircularProgress } from "@mui/material";

export default function ProtectedRoute() {
  const isAuth = useUserStore((s) => s.user.email !== null);
  const { setUser } = useUserStore();

  const { isFetching } = useQuery({
    queryKey: ["me"],
    queryFn: async () => {
      const res = await sendRequest("/me", requestInit("GET", {}));
      setUser(res.user);
      return res.user;
    },
    enabled: !isAuth,
    retry: false,
    gcTime: 0,
  });

  if (!isAuth && isFetching)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );

  if (!isAuth) return <Navigate to="/login" replace />;

  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}
