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
  usePageMetadata({
    title: "The Onlinesourdough Method | onlinesourdough",
    description:
      "Why sourdough? Gustav explains how The Onlinesourdough Method turns the data and context you keep from one project into a starter for the next.",
    url: "https://onlinesourdough.com/about/",
    themeColor: "#f8f2e8",
    ogTitle: "The Onlinesourdough Method | onlinesourdough",
    ogDescription:
      "Why sourdough? Gustav explains how The Onlinesourdough Method turns the data and context you keep from one project into a starter for the next.",
  });

  return (
    <main id="main" className="sub-main">
      <AboutPage />
    </main>
  );
}
