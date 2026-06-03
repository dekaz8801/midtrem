import { createBrowserRouter } from "react-router";
import RootLayout from "../component/RootLayout";
import HomePage from "../pages/HomePage";
import CreatePage from "../pages/CreatePage";
// import RootLayOut from "../component/RootLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/create",
        element: <CreatePage />,
      },
    ],
  },
]);
