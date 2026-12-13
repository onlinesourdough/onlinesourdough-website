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
  usePageMetadata("brochure");

  return (
    <main id="main" className="sub-main">
      <FermentarySignupPage />
    </main>
  );
}
