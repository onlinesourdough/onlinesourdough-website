import { createRoute } from "@tanstack/react-router";
import { LandingPage } from "../features/landing/components/LandingPage";
import { useInitialHashScroll } from "../hooks/use-initial-hash-scroll";
import { usePageMetadata } from "../hooks/use-page-metadata";
import { rootRoute } from "./root-route";

export const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomeRoute,
});

function HomeRoute() {
  useInitialHashScroll();

  usePageMetadata("home");

  return (
    <main id="main" className="home-main revision editorial">
      <LandingPage />
    </main>
  );
}
