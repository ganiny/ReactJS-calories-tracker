/*eslint-disable */

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { LandingPage, TrackPage, ErrorPage, PageLayout, DetailPage } from "./pages";


const router = createBrowserRouter([
  {
    path: "/",
    element: <PageLayout />,
    children: [
      {
        path: "",
        element: <LandingPage />,
      },
      {
        path: "track",
        element: <TrackPage />,
      },
      {
        path: "track/:recordId",
        element: <DetailPage />,
      },
    ],
    errorElement: <ErrorPage />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
