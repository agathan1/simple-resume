import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import ROUTES_MENU from "./routesMenu";
import { LANDING_PAGE } from "./routes";
import Layout from "@/components/templates/Layout";

const routesMenu = ROUTES_MENU.map((route) => ({
  path: route.path,
  element: <route.component />,
  // loader: route.private ? getAuthLoader(queryClient) : guestLoader,
}));

// const admin =  

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      ...routesMenu,
      {
          path: '*',
          element: <Navigate to={LANDING_PAGE}/>,
        },
      // {
      //     path: "/",
      //     element: <Navigate to="/login" />,
      // },
    ],
  },
]);
const Routes = () => {
  return <RouterProvider router={router} />;
};

export default Routes;
