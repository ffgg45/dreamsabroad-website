import { createRoot } from "react-dom/client";
import { createRootRoute, createRouter, createMemoryHistory, RouterProvider, Outlet } from "@tanstack/react-router";
import { Route as Home } from "../src/routes/index";
import { Route as Unis } from "../src/routes/universities";
import { Route as Detail } from "../src/routes/university.$id";
import "../src/styles.css";
const root = createRootRoute({ component: () => <Outlet /> });
const tree = root.addChildren([
  Home.update({ id: "/", path: "/", getParentRoute: () => root } as any),
  Unis.update({ id: "/universities", path: "/universities", getParentRoute: () => root } as any),
  Detail.update({ id: "/university/$id", path: "/university/$id", getParentRoute: () => root } as any),
]);
const router = createRouter({ routeTree: tree, history: createMemoryHistory({ initialEntries: ["/"] }), scrollRestoration: true });
createRoot(document.getElementById("root")!).render(<RouterProvider router={router} />);
