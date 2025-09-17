import React, { type ComponentType } from "react"
import {LANDING_PAGE} from "./routes"

interface Route {
    path: string;
    component: React.LazyExoticComponent<ComponentType>;
}

const LandingPage = React.lazy(() => import("../pages/LandingPage"));

const ROUTES_MENU: Array<Route> = [
    {
        path: LANDING_PAGE,
        component: LandingPage,
    },
];

export default ROUTES_MENU