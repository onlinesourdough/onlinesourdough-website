import { createRoute } from "@tanstack/react-router";
import { FermentarySignupPage } from "../features/fermentary/FermentarySignupPage";
import { usePageMetadata } from "../hooks/use-page-metadata";
import { rootRoute } from "./root-route";

export const fermentaryBrochureRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/fermentary/brochure",
  component: FermentaryBrochureRoute,
});

function FermentaryBrochureRoute() {
  usePageMetadata({
    title: "Get the Fermentary brochure | onlinesourdough",
    description:
      "Ongoing 1:1 sessions to build your AI Operating Model. Get the Fermentary brochure with our approach, session levels, pricing and terms.",
    url: "https://onlinesourdough.com/fermentary/brochure/",
    themeColor: "#f8f2e8",
  });

  return (
    <main id="main" className="sub-main">
      <FermentarySignupPage />
    </main>
  );
}
