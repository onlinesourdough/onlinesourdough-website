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

  usePageMetadata({
    title: "Build what your business needs for AI | onlinesourdough",
    description:
      "I help founders and small teams use their data and context to build software, automate workflows and delegate work to AI agents.",
    url: "https://onlinesourdough.com/",
    themeColor: "#f8f2e8",
    ogTitle: "Build what your business needs for AI | onlinesourdough",
    ogDescription:
      "I help founders and small teams use their data and context to build software, automate workflows and delegate work to AI agents.",
  });

  return (
    <main id="main" className="home-main">
      <LandingPage />
    </main>
  );
}
