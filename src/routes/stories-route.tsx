import { useEffect } from "react";
import { createRoute } from "@tanstack/react-router";
import { StoriesPage } from "../editorial/StoriesPage";
import { usePageMetadata } from "../hooks/use-page-metadata";
import { rootRoute } from "./root-route";

export const storiesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/stories",
  component: StoriesRoute,
});

function StoriesRoute() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);
  usePageMetadata("stories");

  return (
    <main id="main" className="stories-main">
      <StoriesPage />
    </main>
  );
}
