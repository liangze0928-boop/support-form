import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import ConfirmationPage from "./pages/ConfirmationPage.tsx";
import FormPage from "./pages/FormPage.tsx";

import "./index.css";

const router = createBrowserRouter([
  { path: "/", element: <FormPage /> },
  { path: "/confirmation", element: <ConfirmationPage /> },
  {
    path: "*",
    element: (
      <div>
        <h1>404 Not Found</h1>
      </div>
    ),
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
