import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import MainHome from "./pages/MainHome";
import Students from "./pages/Students";
import Price from "./pages/Price";
import Contact from "./pages/Contact";

function App() {
  const routes = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <MainHome />,
        },
        {
          path: "/studentsapp",
          element: <Students />,
        },
        {
          path: "/price",
          element: <Price />,
        },
        {
          path: "/contact",
          element: <Contact />,
        },
      ],
    },
  ]);
  return <RouterProvider router={routes} />;
}

export default App;
