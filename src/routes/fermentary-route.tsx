import { createRoute } from "@tanstack/react-router";
import { FermentaryPage } from "../features/landing/components/FermentaryPage";
import { usePageMetadata } from "../hooks/use-page-metadata";
import { rootRoute } from "./root-route";

export const fermentaryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/fermentary",
  component: FermentaryRoute,
});

function FermentaryRoute() {
  usePageMetadata({
    title: "The Fermentary | onlinesourdough",
    description:
      "Work 1:1 with Gustav to build your AI Operating Model around a tool, a workflow you want to automate or a job you want to delegate to an AI agent.",
    url: "https://onlinesourdough.com/fermentary/",
    themeColor: "#f8f2e8",
  });

  return (
    <main id="main" className="sub-main">
      <FermentaryPage />
    </main>
  );
}
