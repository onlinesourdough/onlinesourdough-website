import { createRoute } from "@tanstack/react-router";
import { FermentaryPage } from "../features/landing/components/FermentaryPage";
import {useInitialHashScroll} from "../hooks/use-initial-hash-scroll";
import { usePageMetadata } from "../hooks/use-page-metadata";
import { rootRoute } from "./root-route";

export const fermentaryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/fermentary",
  component: FermentaryRoute,
});

function FermentaryRoute() {
  useInitialHashScroll();
  usePageMetadata("fermentary");

  return (
    <main id="main" className="fermentary">
      <FermentaryPage />
    </main>
  );
}
