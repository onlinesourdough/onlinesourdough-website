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
      "The Onlinesourdough Method: one shared data and context architecture you own, where you, your team and your agents work from the same place.",
    url: "https://onlinesourdough.com/about/",
    themeColor: "#f8f2e8",
    ogTitle: "The Onlinesourdough Method | onlinesourdough",
    ogDescription:
      "The Onlinesourdough Method: one shared data and context architecture you own, where you, your team and your agents work from the same place.",
  });

  return (
    <main id="main" className="sub-main">
      <AboutPage />
    </main>
  );
}
