import { createRoute } from "@tanstack/react-router";
import { FermentarySignupPage } from "../features/fermentary/FermentarySignupPage";
import { usePageMetadata } from "../hooks/use-page-metadata";
import { rootRoute } from "./root-route";

export const fermentaryDetailsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/fermentary/details",
  component: FermentaryDetailsRoute,
});

function FermentaryDetailsRoute() {
  usePageMetadata("brochure");

  return (
    <main id="main" className="sub-main">
      <FermentarySignupPage />
    </main>
  );
}
