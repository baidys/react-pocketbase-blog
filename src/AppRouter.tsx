import type { JSX } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home";
import PostPage from "./components/PostPage";
import ErrorElement from "./components/ErrorElement";

export default function AppRouter(): JSX.Element {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
      errorElement : <ErrorElement errorProps={null} />
    }, {
      path: "/post/:id",
      element: <PostPage />,
      errorElement : <ErrorElement  errorProps={null} />
    },
  ]);

  return <RouterProvider router={router} />;
}
