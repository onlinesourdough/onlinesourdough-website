import { createRoute } from "@tanstack/react-router";
import { AboutPage } from "../features/landing/components/AboutPage";
import { usePageMetadata } from "../hooks/use-page-metadata";
import { rootRoute } from "./root-route";

export const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: AboutRoute,
});

function AboutRoute() {
  usePageMetadata("about");

  return (
    <main id="main" className="sub-main">
      <AboutPage />
    </main>
  );
}
