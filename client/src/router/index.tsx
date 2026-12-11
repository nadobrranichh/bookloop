import { createBrowserRouter, Outlet } from "react-router";
import App from "../App";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Books from "../pages/Books";
import BookDetail from "../pages/BookDetail";
import Admin from "../pages/Admin";
import UserBooks from "../pages/UserBooks";
import ProtectedRoute from "../pages/ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Outlet />,
    children: [
      { index: true, element: <App /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: "books", element: <Books /> },
          { path: "books/:id", element: <BookDetail /> },
          { path: "admin", element: <Admin /> },
          { path: "me/books", element: <UserBooks /> },
        ],
      },
    ],
  },
]);
