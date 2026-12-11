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
      "Ongoing 1:1 sessions with Gustav for founders and small teams. Structure your data and context architecture so you, your team and your agents can work proactively from one operating model.",
    url: "https://onlinesourdough.com/fermentary/",
    themeColor: "#f8f2e8",
  });

  return (
    <main id="main" className="sub-main">
      <FermentaryPage />
    </main>
  );
}
