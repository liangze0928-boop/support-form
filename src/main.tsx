import { StrictMode } from "react";
import { Provider } from "react-redux";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { store } from "./store";
import ConfirmationPage from "./pages/ConfirmationPage.tsx";
import FormPage from "./pages/FormPage.tsx";

import "./index.css";
import { Box, Typography } from "@mui/material";

const router = createBrowserRouter([
  { path: "/", element: <FormPage /> },
  { path: "/confirmation", element: <ConfirmationPage /> },
  {
    path: "*",
    element: (
      <Typography component={"h1"} variant="h5" color="error" align="center">
        404 Not Found
      </Typography>
    ),
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <Box
        sx={{
          minHeight: "100dvh",
          width: "100vw",
          display: "grid",
          placeItems: "center",
          bgcolor: "background.default",
        }}
      >
        <RouterProvider router={router} />
      </Box>
    </Provider>
  </StrictMode>
);
