import { createBrowserRouter, Outlet } from "react-router";
import { Home } from "@/pages/Home";
import { LoginPage } from "../pages/LoginPage";
import { RecoverPasswordPage } from "../pages/RecoverPasswordPage";
import { RegisterPage } from "../pages/RegisterPage";
import { AuthLayout } from "@/features/auth/authLayout";
import { ResetPasswordPage } from "@/pages/ResetPasswordPage";
import { ErrorPage } from "@/pages/ErrorPages";
import { AccountPage } from "@/pages/AccountPage";
import { ProtecteRoute } from "@/features/auth/ProtecteRoute";

export const router = createBrowserRouter([
  {
    element: <Outlet />,
    errorElement: <ErrorPage />,
    children: [
      { path: "/", element: <Home /> },
      {
        element: <AuthLayout />,
        children: [
          { path: "/login", element: <LoginPage /> },
          { path: "/register", element: <RegisterPage /> },
          { path: "/recover", element: <RecoverPasswordPage /> },
          { path: "/reset-password", element: <ResetPasswordPage /> },
        ],
      },
      {element: <ProtecteRoute />,
        children: [
          { path: "/account", element: <AccountPage />}
        ]
      }
    ],
  },
]);
